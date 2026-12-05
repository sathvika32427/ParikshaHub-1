import express from 'express';
import { Pool } from 'pg';
import Redis from 'ioredis';
import {
  OutboxRelay,
  correlationMiddleware,
  createHealthRouter,
  createLogger,
  requireRole,
  validateServiceEnv,
  type AuthenticatedRequest,
} from '../../../packages/shared/src/index.js';
import { deliverDepartmentWebhook, reconcileReceiptsAndFallback } from './domain/notificationEngine.js';

const SERVICE_NAME = 'notification-api';
const env = validateServiceEnv({
  serviceName: SERVICE_NAME,
  portVar: 'NOTIFICATION_PORT',
  database: { envVar: 'DATABASE_URL_NOTIFICATION', expectedSchema: 'notification_schema' },
  requireRedis: true,
  requireWebhookSecret: true,
  requireJwtSecret: true,
});

const PORT = env.port!;
const JWT_SECRET = env.jwtSecret!;
const WEBHOOK_SECRET = env.deptWebhookHmacSecret!;
const SIMULATORS_URL = process.env.SIMULATORS_URL?.trim() || 'http://simulators:4006';
const logger = createLogger(SERVICE_NAME);

const pool = new Pool({ connectionString: env.databaseUrl! });
const redis = new Redis(env.redisUrl!);

const outboxRelay = new OutboxRelay({
  pool,
  redis,
  onError: (err) => logger.error('OutboxRelay error', { error: String(err) }),
});

const app = express();
app.use(express.json());
app.use(correlationMiddleware(SERVICE_NAME));
app.use(createHealthRouter({ serviceName: SERVICE_NAME, pool, redis }));

app.get('/api/notifications/me', requireRole(['CANDIDATE', 'ADMIN'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const applicantId =
    req.auth!.role === 'ADMIN' && req.query.applicantId ? String(req.query.applicantId) : req.auth!.sub;
  const intents = await pool.query(
    `SELECT i.*,
            COALESCE(json_agg(json_build_object(
              'id', d.id,
              'channel', d.channel,
              'status', d.status,
              'providerMsgId', d.provider_msg_id,
              'sentAt', d.sent_at,
              'deliveredAt', d.delivered_at
            )) FILTER (WHERE d.id IS NOT NULL), '[]') AS dispatches
     FROM notification_intents i
     LEFT JOIN channel_dispatches d ON d.intent_id = i.id
     WHERE i.applicant_id = $1
     GROUP BY i.id
     ORDER BY i.created_at DESC`,
    [applicantId],
  );
  res.json({ notifications: intents.rows });
});

app.get('/api/admin/notifications/stats', requireRole(['ADMIN', 'DEPARTMENT', 'HELPDESK'], JWT_SECRET), async (_req, res) => {
  const intentStats = await pool.query(`
    SELECT status::text AS status, COUNT(*)::int AS count FROM notification_intents GROUP BY status
  `);
  const channelStats = await pool.query(`
    SELECT channel::text AS channel, status::text AS status, COUNT(*)::int AS count
    FROM channel_dispatches GROUP BY channel, status
  `);
  const deptDeliveries = await pool.query(`
    SELECT id, department_id, revision_number, status::text AS status, attempt_count, last_error, delivered_at, created_at
    FROM department_deliveries ORDER BY created_at DESC LIMIT 100
  `);
  res.json({
    intentStats: intentStats.rows,
    channelStats: channelStats.rows,
    departmentDeliveries: deptDeliveries.rows,
  });
});

app.post('/api/admin/notifications/reconcile-receipts', requireRole(['ADMIN'], JWT_SECRET), async (_req, res) => {
  const out = await reconcileReceiptsAndFallback(pool, SIMULATORS_URL, true);
  res.json(out);
});

app.post('/api/admin/notifications/retry-dept-webhooks', requireRole(['ADMIN'], JWT_SECRET), async (_req, res) => {
  const pending = await pool.query(
    `SELECT id FROM department_deliveries WHERE status IN ('PENDING', 'RETRYING') ORDER BY created_at ASC LIMIT 50`,
  );
  const results = [];
  for (const row of pending.rows) {
    try {
      const r = await deliverDepartmentWebhook(pool, WEBHOOK_SECRET, String(row.id));
      results.push({ id: row.id, ...r });
    } catch (err) {
      results.push({ id: row.id, delivered: false, error: err instanceof Error ? err.message : String(err) });
    }
  }
  res.json({ retried: results.length, results });
});

app.get('/info', (_req, res) => {
  res.json({
    service: SERVICE_NAME,
    ownedSchema: 'notification_schema',
    phase: 4,
    smsTpsLimit: Number(process.env.SMS_TPS_LIMIT ?? 100),
    waTpsLimit: Number(process.env.WA_TPS_LIMIT ?? 450),
    smsReceiptTimeoutMs: Number(process.env.SMS_RECEIPT_TIMEOUT_MS ?? 120_000),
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
