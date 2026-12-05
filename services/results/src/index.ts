import express from 'express';
import { Pool } from 'pg';
import Redis from 'ioredis';
import {
  OutboxRelay,
  SystemClock,
  correlationMiddleware,
  createHealthRouter,
  createLogger,
  requireRole,
  validateServiceEnv,
  type AuthenticatedRequest,
} from '../../../packages/shared/src/index.js';
import {
  ensureDefaultDepartments,
  prepareResultRevision,
  publishCorrectedRevisionNow,
  publishIfClockReached,
  rebuildMeritFromEventArchive,
  scheduleResultPublication,
} from './domain/resultsEngine.js';

const SERVICE_NAME = 'results-api';
const env = validateServiceEnv({
  serviceName: SERVICE_NAME,
  portVar: 'RESULTS_PORT',
  database: { envVar: 'DATABASE_URL_RESULTS', expectedSchema: 'results_schema' },
  requireRedis: true,
  requireJwtSecret: true,
});

const PORT = env.port!;
const JWT_SECRET = env.jwtSecret!;
const logger = createLogger(SERVICE_NAME);

const pool = new Pool({ connectionString: env.databaseUrl! });
const redis = new Redis(env.redisUrl!);
const clock = new SystemClock(redis);

const outboxRelay = new OutboxRelay({
  pool,
  redis,
  onError: (err) => logger.error('OutboxRelay error', { error: String(err) }),
});

const app = express();
app.use(express.json({ limit: '5mb' }));
app.use(correlationMiddleware(SERVICE_NAME));
app.use(createHealthRouter({ serviceName: SERVICE_NAME, pool, redis }));

// Public & Peak-Resilient Candidate Result Read Endpoints (Scenario 12 - reads strictly from results_schema + Redis)
app.get('/api/results/status', async (_req, res) => {
  await clock.syncFromRedis().catch(() => undefined);
  const pubRes = await pool.query(`SELECT * FROM result_publications WHERE id = 1`);
  const revRes = await pool.query(
    `SELECT revision_number, reason_code, explanation, merit_checksum, published_at, created_at
     FROM result_revisions ORDER BY revision_number DESC`,
  );
  res.json({
    clockNow: clock.now().toISOString(),
    publication: pubRes.rows[0] ?? { status: 'DRAFT', active_revision: 0 },
    revisions: revRes.rows,
  });
});

app.get('/api/results/me', requireRole(['CANDIDATE', 'ADMIN'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  await clock.syncFromRedis().catch(() => undefined);
  const now = clock.now();

  const pubRes = await pool.query(`SELECT * FROM result_publications WHERE id = 1`);
  const pub = pubRes.rows[0];
  if (
    !pub ||
    pub.status !== 'PUBLISHED' ||
    Number(pub.active_revision) <= 0 ||
    (pub.published_at && now.getTime() < new Date(pub.published_at).getTime())
  ) {
    res.status(403).json({
      error: 'Results have not reached the announced publication time yet',
      status: pub?.status ?? 'DRAFT',
      scheduledPublishedAt: pub?.scheduled_published_at ?? null,
    });
    return;
  }

  const activeRev = Number(pub.active_revision);
  const applicantId =
    req.auth!.role === 'ADMIN' && req.query.applicantId ? String(req.query.applicantId) : req.auth!.sub;

  // Try Redis fast-path cache first so high-concurrency lookups stay responsive
  let entry: Record<string, unknown> | null = null;
  try {
    const cached = await redis.get(`pariksha:results:candidate:${activeRev}:${applicantId}`);
    if (cached) entry = JSON.parse(cached) as Record<string, unknown>;
  } catch {
    // Fallback cleanly to PostgreSQL read model
  }

  const dbEntryRes = await pool.query(
    `SELECT m.*, r.reason_code, r.explanation, r.published_at AS revision_published_at
     FROM merit_entries m
     JOIN result_revisions r ON r.revision_number = m.revision_number
     WHERE m.applicant_id = $1 AND r.published_at IS NOT NULL
     ORDER BY m.revision_number DESC`,
    [applicantId],
  );

  res.json({
    activeRevision: activeRev,
    publishedAt: pub.published_at,
    currentResult: dbEntryRes.rows[0] ?? entry,
    revisionHistory: dbEntryRes.rows,
  });
});

app.get('/api/results/merit', async (req, res) => {
  await clock.syncFromRedis().catch(() => undefined);
  const pubRes = await pool.query(`SELECT * FROM result_publications WHERE id = 1`);
  const pub = pubRes.rows[0];
  const now = clock.now();
  if (
    !pub ||
    pub.status !== 'PUBLISHED' ||
    Number(pub.active_revision) <= 0 ||
    (pub.published_at && now.getTime() < new Date(pub.published_at).getTime())
  ) {
    res.json({ published: false, activeRevision: 0, entries: [], revisions: [] });
    return;
  }

  const limit = Math.min(500, Math.max(1, Number(req.query.limit ?? 100)));
  const offset = Math.max(0, Number(req.query.offset ?? 0));
  const rev = Number(req.query.revision ?? pub.active_revision);

  const entries = await pool.query(
    `SELECT applicant_id, full_name, rank, normalised_score, raw_score, wrong_count, selected_dept_id
     FROM merit_entries
     WHERE revision_number = $1
     ORDER BY rank ASC
     LIMIT $2 OFFSET $3`,
    [rev, limit, offset],
  );
  const revisions = await pool.query(
    `SELECT revision_number, reason_code, explanation, merit_checksum, published_at
     FROM result_revisions WHERE published_at IS NOT NULL ORDER BY revision_number DESC`,
  );
  res.json({
    published: true,
    activeRevision: pub.active_revision,
    entries: entries.rows,
    revisions: revisions.rows,
  });
});

// Department Selection Views (Scenario 14 & Invariant 7)
app.get('/api/departments/:departmentId/selections', requireRole(['DEPARTMENT', 'ADMIN'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const deptId = req.params.departmentId;
  if (req.auth!.role === 'DEPARTMENT' && req.auth!.departmentId && req.auth!.departmentId !== deptId) {
    res.status(403).json({ error: 'Department account can only access its own selections' });
    return;
  }
  await ensureDefaultDepartments(pool);
  const dept = await pool.query(`SELECT * FROM department_posts WHERE department_id = $1`, [deptId]);
  const pub = await pool.query(`SELECT * FROM result_publications WHERE id = 1`);
  const activeRev = Number(pub.rows[0]?.active_revision ?? 0);

  if (activeRev <= 0 || pub.rows[0]?.status !== 'PUBLISHED') {
    res.json({ department: dept.rows[0] ?? null, activeRevision: 0, selections: [] });
    return;
  }

  const selections = await pool.query(
    `SELECT ds.revision_number, ds.department_id, ds.applicant_id, ds.rank, ds.status::text AS status,
            m.full_name, m.normalised_score, m.raw_score
     FROM department_selections ds
     LEFT JOIN merit_entries m ON m.revision_number = ds.revision_number AND m.applicant_id = ds.applicant_id
     WHERE ds.department_id = $1 AND ds.revision_number = $2
     ORDER BY ds.status ASC, ds.rank ASC`,
    [deptId, activeRev],
  );
  res.json({
    department: dept.rows[0] ?? null,
    activeRevision: activeRev,
    selections: selections.rows,
  });
});

// Admin Result Lifecycle Controls
app.post('/api/admin/results/prepare', requireRole(['ADMIN'], JWT_SECRET), async (req, res) => {
  try {
    const out = await prepareResultRevision(pool, {
      reasonCode: req.body?.reasonCode,
      explanation: req.body?.explanation,
      forceOverrideIncomplete: Boolean(req.body?.forceOverrideIncomplete),
    });
    res.status(201).json(out);
  } catch (err) {
    res.status(409).json({ error: err instanceof Error ? err.message : 'Prepare failed' });
  }
});

app.post('/api/admin/results/schedule', requireRole(['ADMIN'], JWT_SECRET), async (req, res) => {
  const scheduledAtRaw = req.body?.scheduledPublishedAt;
  if (!scheduledAtRaw) {
    res.status(400).json({ error: 'scheduledPublishedAt ISO timestamp required' });
    return;
  }
  try {
    const out = await scheduleResultPublication(pool, new Date(String(scheduledAtRaw)), req.correlationId);
    res.json(out);
  } catch (err) {
    res.status(409).json({ error: err instanceof Error ? err.message : 'Schedule failed' });
  }
});

app.post('/api/admin/results/publish-check', requireRole(['ADMIN'], JWT_SECRET), async (req, res) => {
  try {
    const out = await publishIfClockReached(pool, redis, clock, req.correlationId);
    res.status(out.published ? 200 : 409).json(out);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

app.post('/api/admin/results/revise', requireRole(['ADMIN'], JWT_SECRET), async (req, res) => {
  const reasonCode = String(req.body?.reasonCode || 'NORMALISATION_CORRECTION');
  const explanation = String(
    req.body?.explanation || 'Re-computed shift normalisation and published corrected merit revision',
  );
  try {
    const out = await publishCorrectedRevisionNow(
      pool,
      redis,
      clock,
      {
        reasonCode,
        explanation,
        forceOverrideIncomplete: Boolean(req.body?.forceOverrideIncomplete),
      },
      req.correlationId,
    );
    res.json(out);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Revision publication failed' });
  }
});

// Scenario 18: Delete derived merit rows and rebuild from durable event_archive history
app.post('/api/admin/results/delete-and-rebuild', requireRole(['ADMIN'], JWT_SECRET), async (_req, res) => {
  try {
    await pool.query(`DELETE FROM merit_entries; DELETE FROM department_selections;`);
    const out = await rebuildMeritFromEventArchive(pool, redis);
    res.json({ deletedBeforeRebuild: true, ...out });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

// Cross-service Correlation ID Trace Explorer (Deliverable Requirement)
app.get('/api/admin/results/trace/:correlationId', requireRole(['ADMIN', 'HELPDESK'], JWT_SECRET), async (req, res) => {
  const events = await pool.query(
    `SELECT stream_seq::text, stream_id, event_id, event_type, schema_version,
            aggregate_type, aggregate_id, aggregate_seq::text, correlation_id, occurred_at, payload_json
     FROM event_archive
     WHERE correlation_id = $1
     ORDER BY stream_seq ASC`,
    [req.params.correlationId],
  );
  res.json({ correlationId: req.params.correlationId, count: events.rowCount ?? 0, events: events.rows });
});

app.get('/info', async (_req, res) => {
  await clock.syncFromRedis().catch(() => undefined);
  res.json({
    service: SERVICE_NAME,
    ownedSchema: 'results_schema',
    phase: 4,
    clockNow: clock.now().toISOString(),
    status: 'operational',
  });
});

outboxRelay.start();

const server = app.listen(PORT, '0.0.0.0', () => {
  logger.info(`${SERVICE_NAME} listening on port ${PORT}`);
});

const shutdown = async () => {
  outboxRelay.stop();
  server.close();
  await pool.end();
  redis.disconnect();
  process.exit(0);
};

process.on('SIGTERM', () => void shutdown());
process.on('SIGINT', () => void shutdown());
