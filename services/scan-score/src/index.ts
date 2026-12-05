import express from 'express';
import { Pool } from 'pg';
import Redis from 'ioredis';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import {
  EVENT_TYPES,
  EXAM_CYCLE_DEFAULT,
  MinioStorageClient,
  OutboxRelay,
  correlationMiddleware,
  createHealthRouter,
  createLogger,
  requireRole,
  validateServiceEnv,
  writeOutboxEvent,
  type AuthenticatedRequest,
} from '../../../packages/shared/src/index.js';
import {
  ingestAttendanceBatch,
  ingestUploadChunk,
  initUploadSession,
  processScanIngestJob,
} from './domain/scanIngest.js';
import {
  buildDefaultAnswerKeyItems,
  computeAndPersistNormalisation,
  computeEvaluationDiff,
  publishAnswerKeyVersion,
  scoreSheetChunk,
  type KeyItemRule,
  type QuestionBreakdownItem,
} from './domain/scoringEngine.js';

const SERVICE_NAME = 'scan-score-api';
const env = validateServiceEnv({
  serviceName: SERVICE_NAME,
  portVar: 'SCAN_SCORE_PORT',
  database: { envVar: 'DATABASE_URL_SCAN_SCORE', expectedSchema: 'scan_score_schema' },
  requireRedis: true,
  requireMinio: true,
  requireJwtSecret: true,
});

const PORT = env.port!;
const JWT_SECRET = env.jwtSecret!;
const SHEETS_BUCKET = env.minio!.buckets.answerSheets;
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
app.use(express.json({ limit: '25mb' }));
app.use(correlationMiddleware(SERVICE_NAME));
app.use(createHealthRouter({ serviceName: SERVICE_NAME, pool, redis, minio }));

// Resumable Scanning Uploads
app.post('/api/scan/upload/init', requireRole(['SCANNER_OP', 'ADMIN'], JWT_SECRET), async (req, res) => {
  const schema = z.object({
    hubId: z.string().min(2),
    batchChecksum: z.string().min(4),
    totalChunks: z.number().int().min(1).max(500),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const result = await initUploadSession(pool, parsed.data);
  res.status(result.duplicateIgnored ? 200 : 201).json(result);
});

app.post('/api/scan/upload/chunk', requireRole(['SCANNER_OP', 'ADMIN'], JWT_SECRET), async (req, res) => {
  const schema = z.object({
    sessionId: z.string().uuid(),
    chunkIndex: z.number().int().min(0),
    sheets: z.array(
      z.object({
        applicantId: z.string().uuid(),
        shiftId: z.number().int().min(1).max(3),
        barcode: z.string().min(3),
        omrConfidence: z.number().min(0).max(1).optional(),
        corrupt: z.boolean().optional(),
        rawPayloadBase64: z.string().min(1),
      }),
    ),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  try {
    const out = await ingestUploadChunk(pool, minio, SHEETS_BUCKET, parsed.data, req.correlationId);
    if (req.body?.processInline) {
      const confByBarcode = new Map<string, number>();
      for (const item of parsed.data.sheets) {
        if (typeof item.omrConfidence === 'number') {
          confByBarcode.set(item.barcode, item.omrConfidence);
        }
      }
      const barcodes = parsed.data.sheets.map((s) => s.barcode);
      const sheets = await pool.query(
        `SELECT id, barcode, object_key
         FROM answer_sheets
         WHERE ingest_status = 'RECEIVED' AND barcode = ANY($1::text[])`,
        [barcodes],
      );
      for (const s of sheets.rows) {
        await processScanIngestJob(pool, minio, SHEETS_BUCKET, {
          sheetId: String(s.id),
          hubId: String(req.body?.hubId || 'HUB'),
          objectKey: String(s.object_key),
          omrConfidence: confByBarcode.get(String(s.barcode)),
        });
      }
    }
    res.json(out);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Chunk upload failed' });
  }
});

app.get('/api/scan/upload/status/:sessionId', requireRole(['SCANNER_OP', 'ADMIN'], JWT_SECRET), async (req, res) => {
  const resSess = await pool.query(`SELECT * FROM upload_sessions WHERE id = $1`, [req.params.sessionId]);
  if ((resSess.rowCount ?? 0) === 0) {
    res.status(404).json({ error: 'Upload session not found' });
    return;
  }
  res.json({ session: resSess.rows[0] });
});

app.get('/api/scan/sheets', requireRole(['SCANNER_OP', 'ADMIN', 'EXPERT'], JWT_SECRET), async (_req, res) => {
  const summary = await pool.query(`
    SELECT ingest_status::text AS status, COUNT(*)::int AS count
    FROM answer_sheets GROUP BY ingest_status
  `);
  const recent = await pool.query(`
    SELECT id, applicant_id, shift_id, barcode, ingest_status::text AS ingest_status,
           disposition_reason, operator_id, resolved_at, created_at
    FROM answer_sheets ORDER BY created_at DESC LIMIT 100
  `);
  res.json({ summary: summary.rows, sheets: recent.rows });
});

// Manual Review Queue (Scenario 8) & Corrupt Quarantine (Scenario 16)
app.get('/api/scan/review-queue', requireRole(['SCANNER_OP', 'ADMIN', 'EXPERT'], JWT_SECRET), async (_req, res) => {
  const tasks = await pool.query(`
    SELECT t.*, s.applicant_id, s.shift_id, s.barcode, s.object_key, s.parsed_responses_json
    FROM manual_review_tasks t
    JOIN answer_sheets s ON s.id = t.sheet_id
    ORDER BY t.disposition ASC, s.created_at ASC
    LIMIT 100
  `);
  const corrupt = await pool.query(`
    SELECT * FROM corrupt_sheet_quarantine ORDER BY resolved ASC, created_at DESC LIMIT 100
  `);
  res.json({ reviewTasks: tasks.rows, corruptSheets: corrupt.rows });
});

app.post('/api/scan/review-queue/:taskId/resolve', requireRole(['SCANNER_OP', 'ADMIN', 'EXPERT'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const disposition = req.body?.disposition === 'UNRECOVERABLE' ? 'UNRECOVERABLE' : 'TRANSCRIBED';
  const resolvedResponses = req.body?.resolvedResponses ?? {};
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const tRes = await client.query(
      `UPDATE manual_review_tasks
       SET disposition = $2::"ReviewDisposition",
           resolved_responses_json = $3::jsonb,
           assigned_to = $4,
           resolved_at = NOW()
       WHERE id = $1
       RETURNING sheet_id`,
      [req.params.taskId, disposition, JSON.stringify(resolvedResponses), req.auth!.sub],
    );
    if ((tRes.rowCount ?? 0) === 0) {
      await client.query('ROLLBACK');
      res.status(404).json({ error: 'Manual review task not found' });
      return;
    }
    const sheetId = String(tRes.rows[0].sheet_id);
    if (disposition === 'TRANSCRIBED') {
      await client.query(
        `UPDATE answer_sheets
         SET ingest_status = 'OMR_PARSED',
             parsed_responses_json = COALESCE($2::jsonb, parsed_responses_json),
             operator_id = $3,
             resolved_at = NOW()
         WHERE id = $1`,
        [sheetId, JSON.stringify(resolvedResponses), req.auth!.sub],
      );
    } else {
      await client.query(
        `UPDATE answer_sheets
         SET ingest_status = 'REJECTED_UNRECOVERABLE',
             disposition_reason = 'MANUAL_REVIEW_UNRECOVERABLE',
             operator_id = $2,
             resolved_at = NOW()
         WHERE id = $1`,
        [sheetId, req.auth!.sub],
      );
    }
    await client.query('COMMIT');
    res.json({ resolved: true, sheetId, disposition });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    res.status(500).json({ error: String(err) });
  } finally {
    client.release();
  }
});

app.post('/api/scan/corrupt-queue/:id/resolve', requireRole(['SCANNER_OP', 'ADMIN'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const resolved = await pool.query(
    `UPDATE corrupt_sheet_quarantine
     SET resolved = true, operator_id = $2, resolved_at = NOW()
     WHERE id = $1 RETURNING *`,
    [req.params.id, req.auth!.sub],
  );
  if ((resolved.rowCount ?? 0) === 0) {
    res.status(404).json({ error: 'Quarantine entry not found' });
    return;
  }
  const objectKey = String(resolved.rows[0].object_key);
  await pool.query(
    `UPDATE answer_sheets
     SET ingest_status = 'REJECTED_UNRECOVERABLE',
         disposition_reason = 'CONFIRMED_CORRUPT_RESCAN_OR_VOID',
         operator_id = $2,
         resolved_at = NOW()
     WHERE object_key = $1 AND ingest_status = 'CORRUPT_DLQ'`,
    [objectKey, req.auth!.sub],
  );
  res.json({ resolved: true, item: resolved.rows[0] });
});

// Attendance Batch Sync (supports offline/delayed out-of-order sync - Scenario 15)
app.post('/api/attendance/batch', requireRole(['SCANNER_OP', 'ADMIN'], JWT_SECRET), async (req, res) => {
  const schema = z.object({
    records: z.array(
      z.object({
        applicantId: z.string().uuid(),
        shiftId: z.number().int().min(1).max(3),
        centreId: z.string().uuid(),
        status: z.enum(['PRESENT', 'ABSENT']),
        markedAt: z.string(),
      }),
    ),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const out = await ingestAttendanceBatch(pool, parsed.data.records);
  res.json(out);
});

app.get('/api/attendance', requireRole(['SCANNER_OP', 'ADMIN'], JWT_SECRET), async (_req, res) => {
  const rows = await pool.query(`SELECT * FROM attendance_records ORDER BY synced_at DESC LIMIT 100`);
  res.json({ records: rows.rows });
});

// Expert Answer Keys (Provisional -> Revised -> Final)
app.get('/api/expert/answer-keys', async (_req, res) => {
  const keys = await pool.query(
    `SELECT id, shift_id, version_no, stage::text AS stage, key_items_json, published_at
     FROM answer_key_versions ORDER BY shift_id ASC, version_no DESC`,
  );
  res.json({ answerKeys: keys.rows });
});

app.post('/api/expert/answer-keys', requireRole(['EXPERT', 'ADMIN'], JWT_SECRET), async (req, res) => {
  const shiftId = Number(req.body?.shiftId);
  const stage = req.body?.stage as 'PROVISIONAL' | 'REVISED' | 'FINAL';
  if (![1, 2, 3].includes(shiftId) || !['PROVISIONAL', 'REVISED', 'FINAL'].includes(stage)) {
    res.status(400).json({ error: 'Valid shiftId (1..3) and stage (PROVISIONAL|REVISED|FINAL) required' });
    return;
  }
  const keyItems: Record<string, KeyItemRule> =
    req.body?.keyItems && typeof req.body.keyItems === 'object'
      ? req.body.keyItems
      : buildDefaultAnswerKeyItems(150, shiftId);

  const out = await publishAnswerKeyVersion(
    pool,
    {
      shiftId,
      stage,
      keyItems,
      answerOverrides: req.body?.answerOverrides,
      changedQuestions: req.body?.changedQuestions,
      droppedQuestions: req.body?.droppedQuestions,
      multiCorrectQuestions: req.body?.multiCorrectQuestions,
      schemaVersion: req.body?.schemaVersion === 1 ? 1 : 2,
    },
    req.correlationId,
  );
  if (req.body?.scoreImmediately) {
    await scoreSheetChunk(pool, { shiftId, keyVersionId: out.keyVersionId });
  }
  res.status(201).json(out);
});

// Candidate Objections (Rs 100 per question, upheld refunded once)
app.get('/api/objections', requireRole(['CANDIDATE', 'EXPERT', 'ADMIN', 'FINANCE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const rows =
    req.auth!.role === 'CANDIDATE'
      ? await pool.query(`SELECT * FROM objections WHERE applicant_id = $1 ORDER BY created_at DESC`, [req.auth!.sub])
      : await pool.query(`SELECT * FROM objections ORDER BY created_at DESC LIMIT 200`);
  res.json({ objections: rows.rows });
});

app.post('/api/objections', requireRole(['CANDIDATE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const schema = z.object({
    shiftId: z.number().int().min(1).max(3),
    questionNo: z.number().int().min(1).max(150),
    keyVersionId: z.string().uuid(),
    rationale: z.string().min(5),
    paymentStatus: z.string().optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const id = randomUUID();
  const inserted = await pool.query(
    `INSERT INTO objections (
      id, applicant_id, shift_id, question_no, key_version_id, rationale, payment_status, resolution
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, 'PENDING')
    ON CONFLICT (applicant_id, shift_id, question_no, key_version_id) DO UPDATE
      SET rationale = EXCLUDED.rationale
    RETURNING *`,
    [
      id,
      req.auth!.sub,
      parsed.data.shiftId,
      parsed.data.questionNo,
      parsed.data.keyVersionId,
      parsed.data.rationale,
      parsed.data.paymentStatus ?? 'PENDING_PAY',
    ],
  );
  res.status(201).json({ objection: inserted.rows[0] });
});

app.post('/api/expert/objections/:id/resolve', requireRole(['EXPERT', 'ADMIN'], JWT_SECRET), async (req, res) => {
  const resolution = req.body?.resolution === 'UPHELD' ? 'UPHELD' : 'REJECTED';
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const objRes = await client.query(
      `UPDATE objections
       SET resolution = $2::"ObjectionResolution", resolved_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [req.params.id, resolution],
    );
    if ((objRes.rowCount ?? 0) === 0) {
      await client.query('ROLLBACK');
      res.status(404).json({ error: 'Objection not found' });
      return;
    }
    const obj = objRes.rows[0];

    await writeOutboxEvent(client, {
      eventType: EVENT_TYPES.OBJECTIVE_OBJECTION_RESOLVED,
      aggregateType: 'Objection',
      aggregateId: String(obj.id),
      correlationId: req.correlationId,
      payload: {
        objectionId: obj.id,
        applicantId: obj.applicant_id,
        shiftId: obj.shift_id,
        questionNo: obj.question_no,
        keyVersionId: obj.key_version_id,
        resolution,
      },
    });
    await client.query('COMMIT');
    res.json({ objection: obj });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    res.status(500).json({ error: String(err) });
  } finally {
    client.release();
  }
});

// Scoring & Normalisation + Lineage Diff Endpoint (Scenario 10 & Invariant 5)
app.post('/api/scoring/score-shift', requireRole(['EXPERT', 'ADMIN'], JWT_SECRET), async (req, res) => {
  const shiftId = Number(req.body?.shiftId);
  const keyVersionId = String(req.body?.keyVersionId ?? '');
  if (!shiftId || !keyVersionId) {
    res.status(400).json({ error: 'shiftId and keyVersionId required' });
    return;
  }
  const out = await scoreSheetChunk(pool, { shiftId, keyVersionId });
  res.json(out);
});

app.post('/api/scoring/normalise', requireRole(['EXPERT', 'ADMIN'], JWT_SECRET), async (req, res) => {
  try {
    const out = await computeAndPersistNormalisation(
      pool,
      {
        examCycle: req.body?.examCycle ?? EXAM_CYCLE_DEFAULT,
        isFinal: Boolean(req.body?.isFinal),
        overrideShiftStats: req.body?.overrideShiftStats,
      },
      req.correlationId,
    );
    res.json(out);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Normalisation failed' });
  }
});

app.get('/api/scoring/normalisations', requireRole(['EXPERT', 'ADMIN'], JWT_SECRET), async (_req, res) => {
  const rows = await pool.query(
    `SELECT id, exam_cycle, version_no, shift_stats_json, overall_mean, overall_sd, is_final, created_at
     FROM normalisation_versions
     ORDER BY created_at DESC LIMIT 30`,
  );
  res.json({ normalisations: rows.rows });
});

app.get('/api/scoring/lineage/me', requireRole(['CANDIDATE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const evals = await pool.query(
    `SELECT se.*, ak.version_no AS key_version_no, ak.stage::text AS key_stage,
            nv.version_no AS norm_version_no, nv.overall_mean, nv.overall_sd, nv.shift_stats_json,
            s.shift_id, s.barcode, s.object_key, s.ingest_status::text AS ingest_status
     FROM sheet_evaluations se
     JOIN answer_sheets s ON s.id = se.sheet_id
     JOIN answer_key_versions ak ON ak.id = se.answer_key_version_id
     LEFT JOIN normalisation_versions nv ON nv.id = se.normalisation_version_id
     WHERE s.applicant_id = $1
     ORDER BY se.created_at DESC`,
    [req.auth!.sub],
  );
  const enriched = evals.rows.map((row) => {
    const breakdown = Array.isArray(row.question_breakdown_json)
      ? (row.question_breakdown_json as QuestionBreakdownItem[])
      : [];
    const droppedCount = breakdown.filter((b) => b.status === 'DROPPED').length;
    return {
      ...row,
      dropped_count: droppedCount,
    };
  });

  let markChangeDiff: ReturnType<typeof computeEvaluationDiff> = [];
  if (enriched.length >= 2) {
    const latestBreakdown = Array.isArray(enriched[0].question_breakdown_json)
      ? (enriched[0].question_breakdown_json as QuestionBreakdownItem[])
      : [];
    const prevBreakdown = Array.isArray(enriched[1].question_breakdown_json)
      ? (enriched[1].question_breakdown_json as QuestionBreakdownItem[])
      : [];
    markChangeDiff = computeEvaluationDiff(prevBreakdown, latestBreakdown);
  }

  res.json({ evaluations: enriched, markChangeDiff });
});

app.get('/info', (_req, res) => {
  res.json({
    service: SERVICE_NAME,
    ownedSchema: 'scan_score_schema',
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
