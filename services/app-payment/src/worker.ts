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
import { processObjectionUpheldRefund, reconcilePaymentAttempt } from './domain/paymentCore.js';

const SERVICE_NAME = 'app-payment-worker';
const env = validateServiceEnv({
  serviceName: SERVICE_NAME,
  database: { envVar: 'DATABASE_URL_APP_PAYMENT', expectedSchema: 'app_payment_schema' },
  requireRedis: true,
});

const SIMULATORS_URL = process.env.SIMULATORS_URL?.trim() || 'http://simulators:4006';
const logger = createLogger(SERVICE_NAME);
const pool = new Pool({ connectionString: env.databaseUrl! });
const streamRedis = new Redis(env.redisUrl!);
const bullConnection = createBullMQConnection(env.redisUrl!);
const reconcileQueue = createQueue(QUEUE_NAMES.PAYMENT_RECONCILE, bullConnection, {
  attempts: 6,
  backoff: { type: 'exponential', delay: 1500 },
});

const jobRelay = new JobDispatchRelay({
  pool,
  queues: { [QUEUE_NAMES.PAYMENT_RECONCILE]: reconcileQueue },
  onError: (err) => logger.error('JobDispatchRelay error', { error: String(err) }),
});

const streamConsumer = new RedisStreamConsumer({
  pool,
  redis: streamRedis,
  consumerGroup: 'cg:app-pay',
  consumerName: `${SERVICE_NAME}-${process.pid}`,
  handlers: {
    [EVENT_TYPES.OBJECTIVE_OBJECTION_RESOLVED]: async (envelope, tx) => {
      await processObjectionUpheldRefund(pool, SIMULATORS_URL, envelope, tx);
    },
  },
  onError: (err) => logger.error('StreamConsumer error', { error: String(err) }),
});

const reconcileWorker = createWorker<{ attemptId: string; correlationId?: string }>(
  QUEUE_NAMES.PAYMENT_RECONCILE,
  async (job) => {
    const res = await reconcilePaymentAttempt(
      pool,
      SIMULATORS_URL,
      job.data.attemptId,
      job.data.correlationId || 'worker-reconcile',
    );
    await pool.query(`UPDATE job_dispatches SET status = 'COMPLETED' WHERE job_id = $1`, [job.id]);
    logger.info('Executed payment reconciliation job', { jobId: job.id, result: res });
    return res;
  },
  bullConnection,
  { concurrency: 5 },
);

jobRelay.start();
streamConsumer.start();
logger.info(`${SERVICE_NAME} started independently`);

const shutdown = async () => {
  jobRelay.stop();
  await streamConsumer.stop();
  await reconcileWorker.close();
  await reconcileQueue.close();
  await pool.end();
  streamRedis.disconnect();
  bullConnection.disconnect();
  process.exit(0);
};

process.on('SIGTERM', () => void shutdown());
process.on('SIGINT', () => void shutdown());
