import { Pool } from 'pg';
import Redis from 'ioredis';
import {
  EVENT_TYPES,
  JobDispatchRelay,
  QUEUE_NAMES,
  RedisStreamConsumer,
  SystemClock,
  createBullMQConnection,
  createLogger,
  createQueue,
  createWorker,
  validateServiceEnv,
} from '../../../packages/shared/src/index.js';
import { prepareResultRevision, publishIfClockReached } from './domain/resultsEngine.js';

const SERVICE_NAME = 'results-worker';
const env = validateServiceEnv({
  serviceName: SERVICE_NAME,
  database: { envVar: 'DATABASE_URL_RESULTS', expectedSchema: 'results_schema' },
  requireRedis: true,
});

const logger = createLogger(SERVICE_NAME);
const pool = new Pool({ connectionString: env.databaseUrl! });
const streamRedis = new Redis(env.redisUrl!);
const archiveRedis = new Redis(env.redisUrl!);
const bullConnection = createBullMQConnection(env.redisUrl!);
const clock = new SystemClock(streamRedis);
const resultsBuildQueue = createQueue(QUEUE_NAMES.RESULTS_BUILD, bullConnection);

const jobRelay = new JobDispatchRelay({
  pool,
  queues: { [QUEUE_NAMES.RESULTS_BUILD]: resultsBuildQueue },
  onError: (err) => logger.error('JobDispatchRelay error', { error: String(err) }),
});

const streamConsumer = new RedisStreamConsumer({
  pool,
  redis: streamRedis,
  consumerGroup: 'cg:results',
  consumerName: `${SERVICE_NAME}-${process.pid}`,
  handlers: {
    [EVENT_TYPES.APPLICATION_SUBMITTED]: async (envelope, tx) => {
      const p = envelope.payload;
      await tx.query(
        `INSERT INTO candidate_result_inputs (
          applicant_id, full_name, dob, dept_preferences, updated_at
        ) VALUES ($1, $2, $3::date, $4::jsonb, NOW())
        ON CONFLICT (applicant_id) DO UPDATE SET
          full_name = COALESCE(EXCLUDED.full_name, candidate_result_inputs.full_name),
          dob = EXCLUDED.dob,
          dept_preferences = EXCLUDED.dept_preferences,
          updated_at = NOW()`,
        [
          p.applicantId,
          p.fullName ?? null,
          p.dob ?? '1998-01-01',
          JSON.stringify(p.deptPreferences ?? ['DEPT_REVENUE', 'DEPT_HOME']),
        ],
      );
    },
    [EVENT_TYPES.NORMALISATION_COMPUTED]: async (envelope, tx) => {
      const scores = Array.isArray(envelope.payload.candidateScores)
        ? (envelope.payload.candidateScores as Array<Record<string, unknown>>)
        : [];
      for (const cs of scores) {
        await tx.query(
          `INSERT INTO candidate_result_inputs (
            applicant_id, dob, dept_preferences, shift_id, raw_score, normalised_score,
            wrong_count, disposition, score_lineage_json, updated_at
          ) VALUES ($1, '1998-01-01'::date, '[]'::jsonb, $2, $3, $4, $5, $6, $7::jsonb, NOW())
          ON CONFLICT (applicant_id) DO UPDATE SET
            shift_id = EXCLUDED.shift_id,
            raw_score = EXCLUDED.raw_score,
            normalised_score = EXCLUDED.normalised_score,
            wrong_count = EXCLUDED.wrong_count,
            disposition = EXCLUDED.disposition,
            score_lineage_json = EXCLUDED.score_lineage_json,
            updated_at = NOW()`,
          [
            cs.applicantId,
            Number(cs.shiftId),
            Number(cs.rawScore),
            Number(cs.normalisedScore),
            Number(cs.wrongCount ?? 0),
            String(cs.disposition ?? 'SCORED_FINAL'),
            JSON.stringify(cs.lineage ?? {}),
          ],
        );
      }
    },
  },
  onError: (err) => logger.error('StreamConsumer error', { error: String(err) }),
});

const eventArchiveConsumer = new RedisStreamConsumer({
  pool,
  redis: archiveRedis,
  consumerGroup: 'cg:event-archive',
  consumerName: `${SERVICE_NAME}-archive-${process.pid}`,
  handlers: {
    '*': async (envelope, tx, streamId) => {
      await tx.query(
        `INSERT INTO event_archive (
          stream_id, event_id, event_type, schema_version, aggregate_type,
          aggregate_id, aggregate_seq, correlation_id, occurred_at, payload_json
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb)
        ON CONFLICT (event_id) DO NOTHING`,
        [
          streamId,
          envelope.eventId,
          envelope.eventType,
          envelope.schemaVersion,
          envelope.aggregateType,
          envelope.aggregateId,
          envelope.aggregateSeq,
          envelope.correlationId,
          envelope.occurredAt,
          JSON.stringify(envelope.payload),
        ],
      );
      await tx.query(
        `INSERT INTO replay_checkpoints (projector_name, last_stream_id, last_stream_seq, status, updated_at)
         VALUES ('event_archive', $1, COALESCE((SELECT MAX(stream_seq) FROM event_archive), 0), 'ACTIVE', NOW())
         ON CONFLICT (projector_name) DO UPDATE
         SET last_stream_id = EXCLUDED.last_stream_id,
             last_stream_seq = EXCLUDED.last_stream_seq,
             updated_at = NOW()`,
        [streamId],
      );
    },
  },
  onError: (err) => logger.error('EventArchiveConsumer error', { error: String(err) }),
});

const resultsBuildWorker = createWorker<{ reasonCode?: string; explanation?: string }>(
  QUEUE_NAMES.RESULTS_BUILD,
  async (job) => {
    const out = await prepareResultRevision(pool, job.data ?? {});
    await pool.query(`UPDATE job_dispatches SET status = 'COMPLETED' WHERE job_id = $1`, [job.id]);
    logger.info('Executed results build job', { jobId: job.id, revision: out.revisionNumber });
    return out;
  },
  bullConnection,
  { concurrency: 1 },
);

// Periodic clock-gate ticker: automatically publishes SCHEDULED results when SystemClock reaches scheduledPublishedAt
const clockGateTicker = setInterval(() => {
  void publishIfClockReached(pool, streamRedis, clock, `clock-tick-${Date.now()}`).catch((err) =>
    logger.error('Clock gate ticker error', { error: String(err) }),
  );
}, 2000);

jobRelay.start();
streamConsumer.start();
eventArchiveConsumer.start();
logger.info(`${SERVICE_NAME} started independently (including cg:event-archive & clock gate ticker)`);

const shutdown = async () => {
  clearInterval(clockGateTicker);
  jobRelay.stop();
  await streamConsumer.stop();
  await eventArchiveConsumer.stop();
  await resultsBuildWorker.close();
  await resultsBuildQueue.close();
  await pool.end();
  streamRedis.disconnect();
  archiveRedis.disconnect();
  bullConnection.disconnect();
  process.exit(0);
};

process.on('SIGTERM', () => void shutdown());
process.on('SIGINT', () => void shutdown());
