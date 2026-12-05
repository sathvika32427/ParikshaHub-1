import { Pool } from 'pg';
import Redis from 'ioredis';
import {
  EVENT_TYPES,
  JobDispatchRelay,
  MinioStorageClient,
  QUEUE_NAMES,
  RedisStreamConsumer,
  createBullMQConnection,
  createLogger,
  createParikshaUpcaster,
  createQueue,
  createWorker,
  validateServiceEnv,
} from '../../../packages/shared/src/index.js';
import { processScanIngestJob } from './domain/scanIngest.js';
import { scoreSheetChunk } from './domain/scoringEngine.js';

const SERVICE_NAME = 'scan-score-worker';
const env = validateServiceEnv({
  serviceName: SERVICE_NAME,
  database: { envVar: 'DATABASE_URL_SCAN_SCORE', expectedSchema: 'scan_score_schema' },
  requireRedis: true,
  requireMinio: true,
});

const SHEETS_BUCKET = env.minio!.buckets.answerSheets;
const logger = createLogger(SERVICE_NAME);
const pool = new Pool({ connectionString: env.databaseUrl! });
const streamRedis = new Redis(env.redisUrl!);
const bullConnection = createBullMQConnection(env.redisUrl!);
const minio = new MinioStorageClient(env.minio);
const scanIngestQueue = createQueue(QUEUE_NAMES.SCAN_INGEST, bullConnection);
const scanDlqQueue = createQueue(QUEUE_NAMES.SCAN_DLQ, bullConnection);
const scoringQueue = createQueue(QUEUE_NAMES.SCORING, bullConnection);

const upcaster = createParikshaUpcaster();

const jobRelay = new JobDispatchRelay({
  pool,
  queues: {
    [QUEUE_NAMES.SCAN_INGEST]: scanIngestQueue,
    [QUEUE_NAMES.SCAN_DLQ]: scanDlqQueue,
    [QUEUE_NAMES.SCORING]: scoringQueue,
  },
  onError: (err) => logger.error('JobDispatchRelay error', { error: String(err) }),
});

const streamConsumer = new RedisStreamConsumer({
  pool,
  redis: streamRedis,
  consumerGroup: 'cg:scan-score',
  consumerName: `${SERVICE_NAME}-${process.pid}`,
  upcaster,
  targetVersions: { AnswerKeyVersionPublished: 2 },
  handlers: {
    [EVENT_TYPES.SEAT_ALLOCATED]: async (envelope) => {
      logger.info('Indexed candidate seat allocation in scan-score', {
        applicantId: envelope.payload.applicantId,
        shiftId: envelope.payload.shiftId,
      });
    },
    [EVENT_TYPES.ANSWER_KEY_VERSION_PUBLISHED]: async (envelope) => {
      logger.info('Received upcasted AnswerKeyVersionPublished v2', {
        eventId: envelope.eventId,
        schemaVersion: envelope.schemaVersion,
        droppedQuestions: envelope.payload.droppedQuestions,
      });
    },
  },
  onError: (err) => logger.error('StreamConsumer error', { error: String(err) }),
});

const scanIngestWorker = createWorker<{
  sheetId: string;
  hubId: string;
  objectKey: string;
  omrConfidence?: number;
}>(
  QUEUE_NAMES.SCAN_INGEST,
  async (job) => {
    const res = await processScanIngestJob(pool, minio, SHEETS_BUCKET, job.data);
    await pool.query(`UPDATE job_dispatches SET status = 'COMPLETED' WHERE job_id = $1`, [job.id]);
    logger.info('Executed scan ingest job', { jobId: job.id, status: res.status });
    return res;
  },
  bullConnection,
  { concurrency: 5 },
);

const scanDlqWorker = createWorker(
  QUEUE_NAMES.SCAN_DLQ,
  async (job) => {
    await pool.query(`UPDATE job_dispatches SET status = 'COMPLETED' WHERE job_id = $1`, [job.id]);
    logger.warn('Recorded corrupt sheet into quarantine DLQ', { jobId: job.id, data: job.data });
    return { quarantined: true };
  },
  bullConnection,
  { concurrency: 2 },
);

const scoringWorker = createWorker<{
  shiftId: number;
  keyVersionId: string;
  sheetIds: string[];
}>(
  QUEUE_NAMES.SCORING,
  async (job) => {
    const out = await scoreSheetChunk(pool, {
      shiftId: job.data.shiftId,
      keyVersionId: job.data.keyVersionId,
      sheetIds: job.data.sheetIds,
    });
    await pool.query(`UPDATE job_dispatches SET status = 'COMPLETED' WHERE job_id = $1`, [job.id]);
    logger.info('Executed chunked scoring job', { jobId: job.id, scoredCount: out.scoredCount });
    return out;
  },
  bullConnection,
  { concurrency: 4 },
);

jobRelay.start();
streamConsumer.start();
logger.info(`${SERVICE_NAME} started independently`);

const shutdown = async () => {
  jobRelay.stop();
  await streamConsumer.stop();
  await scanIngestWorker.close();
  await scanDlqWorker.close();
  await scoringWorker.close();
  await scanIngestQueue.close();
  await scanDlqQueue.close();
  await scoringQueue.close();
  await pool.end();
  streamRedis.disconnect();
  bullConnection.disconnect();
  process.exit(0);
};

process.on('SIGTERM', () => void shutdown());
process.on('SIGINT', () => void shutdown());
