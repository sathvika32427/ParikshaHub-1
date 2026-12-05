import express from 'express';
import { Pool } from 'pg';
import Redis from 'ioredis';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import {
  MinioStorageClient,
  OutboxRelay,
  QUEUE_NAMES,
  correlationMiddleware,
  createHealthRouter,
  createLogger,
  deterministicJobId,
  enqueueDurableJob,
  requireAuth,
  requireRole,
  signAdmitCardQrToken,
  validateServiceEnv,
  type AuthenticatedRequest,
} from '../../../packages/shared/src/index.js';
import { cancelCentreAndReallocate, runBulkAllocation } from './domain/allocator.js';
import { verifyAdmitCardQr } from './domain/admitCards.js';

const SERVICE_NAME = 'alloc-admit-api';
const env = validateServiceEnv({
  serviceName: SERVICE_NAME,
  portVar: 'ALLOC_ADMIT_PORT',
  database: { envVar: 'DATABASE_URL_ALLOC_ADMIT', expectedSchema: 'alloc_admit_schema' },
  requireRedis: true,
  requireMinio: true,
  requireQrSecret: true,
  requireJwtSecret: true,
});

const PORT = env.port!;
const JWT_SECRET = env.jwtSecret!;
const QR_SECRET = env.qrHmacSecret!;
const ADMIT_BUCKET = env.minio!.buckets.admitCards;
const logger = createLogger(SERVICE_NAME);

const pool = new Pool({ connectionString: env.databaseUrl! });
const redis = new Redis(env.redisUrl!);
const minio = new MinioStorageClient(env.minio);

const outboxRelay = new OutboxRelay({
  pool,
  redis,
  onError: (err) => logger.error('OutboxRelay error', { error: String(err) }),
});

const app = express();
app.use(express.json({ limit: '5mb' }));
app.use(correlationMiddleware(SERVICE_NAME));
app.use(createHealthRouter({ serviceName: SERVICE_NAME, pool, redis, minio }));

const CreateCentreSchema = z.object({
  code: z.string().min(2),
  districtCode: z.string().min(2),
  name: z.string().min(2),
  shifts: z
    .array(
      z.object({
        shiftId: z.number().int().min(1).max(3),
        totalCapacity: z.number().int().min(10).max(5000),
        groundFloorCapacity: z.number().int().min(0),
        scribeCapacity: z.number().int().min(0),
      }),
    )
    .min(1),
});

// Centres & Shifts Admin
app.get('/api/admin/centres', requireRole(['ADMIN', 'HELPDESK', 'SCANNER_OP'], JWT_SECRET), async (_req, res) => {
  const centres = await pool.query(`
    SELECT c.id, c.code, c.district_code, c.name, c.status::text AS status,
           COALESCE(json_agg(json_build_object(
             'id', cs.id,
             'shiftId', cs.shift_id,
             'totalCapacity', cs.total_capacity,
             'groundFloorCapacity', cs.ground_floor_capacity,
             'scribeCapacity', cs.scribe_capacity,
             'totalAllocated', cs.total_allocated,
             'groundFloorAllocated', cs.ground_floor_allocated,
             'scribeAllocated', cs.scribe_allocated,
             'status', cs.status
           ) ORDER BY cs.shift_id) FILTER (WHERE cs.id IS NOT NULL), '[]') AS shifts
    FROM centres c
    LEFT JOIN centre_shifts cs ON cs.centre_id = c.id
    GROUP BY c.id
    ORDER BY c.district_code ASC, c.code ASC
  `);
  res.json({ centres: centres.rows });
});

app.post('/api/admin/centres', requireRole(['ADMIN'], JWT_SECRET), async (req, res) => {
  const parsed = CreateCentreSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  for (const s of parsed.data.shifts) {
    if (s.groundFloorCapacity > s.totalCapacity) {
      res.status(400).json({ error: 'groundFloorCapacity cannot exceed totalCapacity' });
      return;
    }
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const centreId = randomUUID();
    const cRes = await client.query(
      `INSERT INTO centres (id, code, district_code, name, status)
       VALUES ($1, $2, $3, $4, 'OPEN')
       ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name, district_code = EXCLUDED.district_code
       RETURNING *`,
      [centreId, parsed.data.code, parsed.data.districtCode, parsed.data.name],
    );
    const actualCentreId = String(cRes.rows[0].id);
    for (const s of parsed.data.shifts) {
      await client.query(
        `INSERT INTO centre_shifts (
          id, centre_id, shift_id, total_capacity, ground_floor_capacity, scribe_capacity, status
        ) VALUES ($1, $2, $3, $4, $5, $6, 'OPEN')
        ON CONFLICT (centre_id, shift_id) DO UPDATE SET
          total_capacity = EXCLUDED.total_capacity,
          ground_floor_capacity = EXCLUDED.ground_floor_capacity,
          scribe_capacity = EXCLUDED.scribe_capacity`,
        [randomUUID(), actualCentreId, s.shiftId, s.totalCapacity, s.groundFloorCapacity, s.scribeCapacity],
      );
    }
    await client.query('COMMIT');
    res.status(201).json({ centre: cRes.rows[0] });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to create centre' });
  } finally {
    client.release();
  }
});

app.post('/api/admin/centres/:centreId/cancel', requireRole(['ADMIN'], JWT_SECRET), async (req, res) => {
  try {
    const result = await cancelCentreAndReallocate(pool, req.params.centreId, req.correlationId);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Cancellation failed' });
  }
});

// Allocations
app.post('/api/admin/allocations/run', requireRole(['ADMIN'], JWT_SECRET), async (req, res) => {
  try {
    const asyncMode = Boolean(req.body?.async);
    if (asyncMode) {
      const runId = randomUUID();
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        await enqueueDurableJob(client, {
          queueName: QUEUE_NAMES.ALLOCATION,
          jobName: 'bulk-allocation-run',
          jobId: deterministicJobId.allocationRun(runId),
          priority: 5,
          payload: { runId, correlationId: req.correlationId },
        });
        await client.query('COMMIT');
      } finally {
        client.release();
      }
      res.status(202).json({ queued: true, runId });
      return;
    }

    const result = await runBulkAllocation(pool, req.correlationId);
    res.json(result);
  } catch (err) {
    logger.error('Allocation run error', { error: String(err) });
    res.status(500).json({ error: 'Allocation run failed' });
  }
});

app.get('/api/admin/allocations/runs', requireRole(['ADMIN', 'HELPDESK'], JWT_SECRET), async (_req, res) => {
  const runs = await pool.query(`SELECT * FROM allocation_runs ORDER BY started_at DESC LIMIT 25`);
  const unplaced = await pool.query(`SELECT * FROM unplaced_allocations ORDER BY created_at DESC LIMIT 100`);
  const eligibleStats = await pool.query(`
    SELECT COUNT(*)::int AS total_inputs,
           COUNT(*) FILTER (WHERE eligible_for_allocation)::int AS eligible_count,
           COUNT(*) FILTER (WHERE eligible_for_allocation AND (needs_ground_floor OR needs_scribe))::int AS accessible_eligible_count
    FROM applicant_allocation_inputs
  `);
  res.json({
    runs: runs.rows,
    unplaced: unplaced.rows,
    stats: eligibleStats.rows[0],
  });
});

app.get('/api/allocations/me', requireRole(['CANDIDATE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const seatRes = await pool.query(
    `SELECT sa.*, cs.shift_id, c.code AS centre_code, c.name AS centre_name,
            c.district_code, c.status::text AS centre_status
     FROM seat_assignments sa
     JOIN centre_shifts cs ON cs.id = sa.centre_shift_id
     JOIN centres c ON c.id = cs.centre_id
     WHERE sa.applicant_id = $1 AND sa.status = 'ACTIVE'
     LIMIT 1`,
    [req.auth!.sub],
  );
  const inputRes = await pool.query(
    `SELECT * FROM applicant_allocation_inputs WHERE applicant_id = $1`,
    [req.auth!.sub],
  );
  res.json({
    allocationInput: inputRes.rows[0] ?? null,
    seatAssignment: seatRes.rows[0] ?? null,
  });
});

app.get('/api/allocations/roster', requireRole(['SCANNER_OP', 'ADMIN'], JWT_SECRET), async (req, res) => {
  const shiftFilter = req.query.shiftId ? Number(req.query.shiftId) : null;
  const rows = shiftFilter
    ? await pool.query(
        `SELECT sa.applicant_id, sa.seat_number, cs.shift_id, c.id AS centre_id, c.code AS centre_code, c.name AS centre_name
         FROM seat_assignments sa
         JOIN centre_shifts cs ON cs.id = sa.centre_shift_id
         JOIN centres c ON c.id = cs.centre_id
         WHERE sa.status = 'ACTIVE' AND cs.shift_id = $1
         ORDER BY c.code ASC, sa.seat_number ASC
         LIMIT 200`,
        [shiftFilter],
      )
    : await pool.query(
        `SELECT sa.applicant_id, sa.seat_number, cs.shift_id, c.id AS centre_id, c.code AS centre_code, c.name AS centre_name
         FROM seat_assignments sa
         JOIN centre_shifts cs ON cs.id = sa.centre_shift_id
         JOIN centres c ON c.id = cs.centre_id
         WHERE sa.status = 'ACTIVE'
         ORDER BY cs.shift_id ASC, c.code ASC, sa.seat_number ASC
         LIMIT 200`,
      );
  res.json({ roster: rows.rows });
});

// Admit Cards & QR Verification
app.get('/api/admit-cards/me', requireRole(['CANDIDATE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const cardRes = await pool.query(
    `SELECT ac.*, v.version_no, v.qr_token_jti, v.object_key AS version_object_key, v.status::text AS version_status
     FROM admit_cards ac
     LEFT JOIN admit_card_versions v ON v.admit_card_id = ac.id AND v.version_no = ac.active_version
     WHERE ac.applicant_id = $1`,
    [req.auth!.sub],
  );

  if ((cardRes.rowCount ?? 0) === 0) {
    res.json({ status: 'NOT_ALLOCATED', admitCard: null, qrToken: null });
    return;
  }

  const row = cardRes.rows[0];
  const qrToken =
    row.status === 'READY' && row.qr_token_jti
      ? signAdmitCardQrToken(
          { cardId: String(row.id), versionNo: Number(row.active_version), jti: String(row.qr_token_jti) },
          QR_SECRET,
        )
      : null;

  res.json({
    status: row.status,
    admitCard: row,
    qrToken,
  });
});

app.get('/api/admit-cards/me/pdf', requireRole(['CANDIDATE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const cardRes = await pool.query(
    `SELECT active_version, status::text AS status, current_object_key
     FROM admit_cards WHERE applicant_id = $1`,
    [req.auth!.sub],
  );
  if ((cardRes.rowCount ?? 0) === 0 || cardRes.rows[0].status !== 'READY' || !cardRes.rows[0].current_object_key) {
    res.status(409).json({
      error: 'Admit card PDF is still generating or not yet ready',
      status: cardRes.rows[0]?.status ?? 'NOT_ALLOCATED',
    });
    return;
  }
  const buf = await minio.getObjectBuffer(ADMIT_BUCKET, String(cardRes.rows[0].current_object_key));
  res.setHeader('content-type', 'application/pdf');
  res.setHeader(
    'content-disposition',
    `attachment; filename="parikshahub-admit-card-v${cardRes.rows[0].active_version}.pdf"`,
  );
  res.send(buf);
});

app.post('/api/admin/admit-cards/regenerate-all', requireRole(['ADMIN'], JWT_SECRET), async (req, res) => {
  const activeSeats = await pool.query(`
    SELECT sa.id AS seat_assignment_id, sa.applicant_id, COALESCE(ac.active_version, 0) AS active_version
    FROM seat_assignments sa
    LEFT JOIN admit_cards ac ON ac.applicant_id = sa.applicant_id
    WHERE sa.status = 'ACTIVE'
  `);
  const client = await pool.connect();
  let queued = 0;
  try {
    await client.query('BEGIN');
    for (const s of activeSeats.rows) {
      const nextVer = Number(s.active_version) + 1;
      await enqueueDurableJob(client, {
        queueName: QUEUE_NAMES.ADMIT_CARD,
        jobName: 'generate-admit-card',
        jobId: deterministicJobId.admitCard(String(s.applicant_id), nextVer),
        priority: 10,
        payload: {
          applicantId: String(s.applicant_id),
          seatAssignmentId: String(s.seat_assignment_id),
          versionNo: nextVer,
          correlationId: req.correlationId,
        },
      });
      queued += 1;
    }
    await client.query('COMMIT');
    res.status(202).json({ queued });
  } finally {
    client.release();
  }
});

app.get('/api/admin/admit-cards/summary', requireRole(['ADMIN', 'HELPDESK'], JWT_SECRET), async (_req, res) => {
  const counts = await pool.query(`
    SELECT COUNT(*)::int AS total,
           COUNT(*) FILTER (WHERE status = 'READY')::int AS ready,
           COUNT(*) FILTER (WHERE status = 'PENDING')::int AS pending,
           COUNT(*) FILTER (WHERE status = 'REVOKED')::int AS revoked
    FROM admit_cards
  `);
  res.json(counts.rows[0]);
});

// Public QR verification endpoint (anyone can verify — Invariant 8)
app.get('/api/admit-cards/verify', async (req, res) => {
  const token = String(req.query.token ?? '');
  if (!token) {
    res.status(400).json({ valid: false, reason: 'MISSING_QR_TOKEN' });
    return;
  }
  const result = await verifyAdmitCardQr(pool, QR_SECRET, token);
  res.status(result.valid ? 200 : 404).json(result);
});

app.get('/info', (_req, res) => {
  res.json({
    service: SERVICE_NAME,
    ownedSchema: 'alloc_admit_schema',
    phase: 4,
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
