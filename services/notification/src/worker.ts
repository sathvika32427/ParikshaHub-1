import { Pool } from 'pg';
import Redis from 'ioredis';
import {
  EVENT_TYPES,
  JobDispatchRelay,
  QUEUE_NAMES,
  RedisStreamConsumer,
  createBullMQConnection,
  createLogger,
  createQueue,
  createWorker,
  validateServiceEnv,
} from '../../../packages/shared/src/index.js';
import {
  createNotificationIntentAndEnqueue,
  deliverDepartmentWebhook,
  dispatchChannelNotification,
  handleResultPublishedEvents,
  projectCandidateContact,
  reconcileReceiptsAndFallback,
} from './domain/notificationEngine.js';

const SERVICE_NAME = 'notification-worker';
const env = validateServiceEnv({
  serviceName: SERVICE_NAME,
  database: { envVar: 'DATABASE_URL_NOTIFICATION', expectedSchema: 'notification_schema' },
  requireRedis: true,
  requireWebhookSecret: true,
});

const logger = createLogger(SERVICE_NAME);
const SMS_TPS_LIMIT = Number(process.env.SMS_TPS_LIMIT ?? 100);
const WA_TPS_LIMIT = Number(process.env.WA_TPS_LIMIT ?? 450);
const SMS_RECEIPT_TIMEOUT_MS = Number(process.env.SMS_RECEIPT_TIMEOUT_MS ?? 120_000);
const SIMULATORS_URL = process.env.SIMULATORS_URL?.trim() || 'http://simulators:4006';

const pool = new Pool({ connectionString: env.databaseUrl! });
const streamRedis = new Redis(env.redisUrl!);
const bullConnection = createBullMQConnection(env.redisUrl!);

const smsQueue = createQueue(QUEUE_NAMES.NOTIF_SMS, bullConnection);
const waQueue = createQueue(QUEUE_NAMES.NOTIF_WHATSAPP, bullConnection);
const deptWebhookQueue = createQueue(QUEUE_NAMES.DEPT_WEBHOOK, bullConnection, {
  attempts: 25,
  backoff: { type: 'exponential', delay: 5000 },
});

const jobRelay = new JobDispatchRelay({
  pool,
  queues: {
    [QUEUE_NAMES.NOTIF_SMS]: smsQueue,
    [QUEUE_NAMES.NOTIF_WHATSAPP]: waQueue,
    [QUEUE_NAMES.DEPT_WEBHOOK]: deptWebhookQueue,
  },
  onError: (err) => logger.error('JobDispatchRelay error', { error: String(err) }),
});

const streamConsumer = new RedisStreamConsumer({
  pool,
  redis: streamRedis,
  consumerGroup: 'cg:notif',
  consumerName: `${SERVICE_NAME}-${process.pid}`,
  handlers: {
    [EVENT_TYPES.APPLICATION_SUBMITTED]: async (envelope, tx) => {
      await projectCandidateContact(tx, envelope);
    },
    [EVENT_TYPES.ADMIT_CARD_ISSUED]: async (envelope, tx) => {
      await createNotificationIntentAndEnqueue(tx, {
        applicantId: String(envelope.payload.applicantId),
        sourceEventId: envelope.eventId,
        notificationType: 'ADMIT_CARD_READY',
        priority: 5,
        channel: 'WHATSAPP',
        payload: envelope.payload,
        correlationId: envelope.correlationId,
      });
    },
    [EVENT_TYPES.SEAT_REALLOCATED]: async (envelope, tx) => {
      await createNotificationIntentAndEnqueue(tx, {
        applicantId: String(envelope.payload.applicantId),
        sourceEventId: envelope.eventId,
        notificationType: 'CENTRE_REALLOCATED',
        priority: 1,
        channel: 'SMS',
        payload: envelope.payload,
        correlationId: envelope.correlationId,
      });
    },
    [EVENT_TYPES.RESULT_PUBLISHED]: async (envelope, tx) => {
      await handleResultPublishedEvents(tx, envelope, SIMULATORS_URL);
    },
    [EVENT_TYPES.RESULT_REVISION_PUBLISHED]: async (envelope, tx) => {
      await handleResultPublishedEvents(tx, envelope, SIMULATORS_URL);
    },
  },
  onError: (err) => logger.error('StreamConsumer error', { error: String(err) }),
});

const smsWorker = createWorker<{ intentId: string; applicantId: string; correlationId?: string }>(
  QUEUE_NAMES.NOTIF_SMS,
  async (job) => {
    const out = await dispatchChannelNotification(pool, SIMULATORS_URL, SMS_RECEIPT_TIMEOUT_MS, {
      intentId: job.data.intentId,
      applicantId: job.data.applicantId,
      channel: 'SMS',
      correlationId: job.data.correlationId || 'sms-worker',
    });
    await pool.query(`UPDATE job_dispatches SET status = 'COMPLETED' WHERE job_id = $1`, [job.id]);
    return out;
  },
  bullConnection,
  {
    concurrency: 20,
    limiter: { max: SMS_TPS_LIMIT, duration: 1000 },
  },
);

const waWorker = createWorker<{ intentId: string; applicantId: string; correlationId?: string }>(
  QUEUE_NAMES.NOTIF_WHATSAPP,
  async (job) => {
    const out = await dispatchChannelNotification(pool, SIMULATORS_URL, SMS_RECEIPT_TIMEOUT_MS, {
      intentId: job.data.intentId,
      applicantId: job.data.applicantId,
      channel: 'WHATSAPP',
      correlationId: job.data.correlationId || 'wa-worker',
    });
    await pool.query(`UPDATE job_dispatches SET status = 'COMPLETED' WHERE job_id = $1`, [job.id]);
    return out;
  },
  bullConnection,
  {
    concurrency: 40,
    limiter: { max: WA_TPS_LIMIT, duration: 1000 },
  },
);

const deptWebhookWorker = createWorker<{ deliveryId: string }>(
  QUEUE_NAMES.DEPT_WEBHOOK,
  async (job) => {
    const out = await deliverDepartmentWebhook(pool, env.deptWebhookHmacSecret!, job.data.deliveryId);
    await pool.query(`UPDATE job_dispatches SET status = 'COMPLETED' WHERE job_id = $1`, [job.id]);
    return out;
  },
  bullConnection,
  { concurrency: 10 },
);

// Periodic receipt reconciler (detects silent drops & triggers single WhatsApp fallback)
const receiptTimer = setInterval(() => {
  void reconcileReceiptsAndFallback(pool, SIMULATORS_URL, false).catch((err) =>
    logger.error('Receipt reconciler error', { error: String(err) }),
  );
}, 3000);

jobRelay.start();
streamConsumer.start();
logger.info(`${SERVICE_NAME} started independently`, {
  SMS_TPS_LIMIT,
  WA_TPS_LIMIT,
  SMS_RECEIPT_TIMEOUT_MS,
});

const shutdown = async () => {
  clearInterval(receiptTimer);
  jobRelay.stop();
  await streamConsumer.stop();
  await smsWorker.close();
  await waWorker.close();
  await deptWebhookWorker.close();
  await smsQueue.close();
  await waQueue.close();
  await deptWebhookQueue.close();
  await pool.end();
  streamRedis.disconnect();
  bullConnection.disconnect();
  process.exit(0);
};

process.on('SIGTERM', () => void shutdown());
process.on('SIGINT', () => void shutdown());
