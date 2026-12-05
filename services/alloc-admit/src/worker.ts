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
  createQueue,
  createWorker,
  deterministicJobId,
  enqueueDurableJob,
  validateServiceEnv,
} from '../../../packages/shared/src/index.js';
import { runBulkAllocation } from './domain/allocator.js';
import { generateAdmitCardForApplicant } from './domain/admitCards.js';

const SERVICE_NAME = 'alloc-admit-worker';
const env = validateServiceEnv({
  serviceName: SERVICE_NAME,
  database: { envVar: 'DATABASE_URL_ALLOC_ADMIT', expectedSchema: 'alloc_admit_schema' },
  requireRedis: true,
  requireMinio: true,
  requireQrSecret: true,
});

const logger = createLogger(SERVICE_NAME);
const pool = new Pool({ connectionString: env.databaseUrl! });
const streamRedis = new Redis(env.redisUrl!);
const bullConnection = createBullMQConnection(env.redisUrl!);
const minio = new MinioStorageClient(env.minio);
const allocationQueue = createQueue(QUEUE_NAMES.ALLOCATION, bullConnection);
const admitCardQueue = createQueue(QUEUE_NAMES.ADMIT_CARD, bullConnection);

const jobRelay = new JobDispatchRelay({
  pool,
  queues: {
    [QUEUE_NAMES.ALLOCATION]: allocationQueue,
    [QUEUE_NAMES.ADMIT_CARD]: admitCardQueue,
  },
  onError: (err) => logger.error('JobDispatchRelay error', { error: String(err) }),
});

const streamConsumer = new RedisStreamConsumer({
  pool,
  redis: streamRedis,
  consumerGroup: 'cg:alloc-admit',
  consumerName: `${SERVICE_NAME}-${process.pid}`,
  handlers: {
    [EVENT_TYPES.APPLICATION_SUBMITTED]: async (envelope, tx) => {
      const p = envelope.payload;
      await tx.query(
        `INSERT INTO applicant_allocation_inputs (
          applicant_id, exam_cycle, pref_district_1, pref_district_2, pref_district_3,
          needs_ground_floor, needs_scribe, photo_object_key, photo_sha256,
          eligible_for_allocation, applied_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::timestamptz, NOW())
        ON CONFLICT (applicant_id) DO UPDATE SET
          pref_district_1 = EXCLUDED.pref_district_1,
          pref_district_2 = EXCLUDED.pref_district_2,
          pref_district_3 = EXCLUDED.pref_district_3,
          needs_ground_floor = EXCLUDED.needs_ground_floor,
          needs_scribe = EXCLUDED.needs_scribe,
          photo_object_key = COALESCE(EXCLUDED.photo_object_key, applicant_allocation_inputs.photo_object_key),
          photo_sha256 = COALESCE(EXCLUDED.photo_sha256, applicant_allocation_inputs.photo_sha256),
          eligible_for_allocation = applicant_allocation_inputs.eligible_for_allocation OR EXCLUDED.eligible_for_allocation,
          updated_at = NOW()`,
        [
          p.applicantId,
          p.examCycle ?? 'SSRB-2026',
          p.prefDistrict1,
          p.prefDistrict2,
          p.prefDistrict3,
          Boolean(p.needsGroundFloor),
          Boolean(p.needsScribe),
          p.photoObjectKey ?? null,
          p.photoSha256 ?? null,
          Boolean(p.feeWaiverEligible),
          p.appliedAt ?? envelope.occurredAt,
        ],
      );
    },
    [EVENT_TYPES.EXAM_FEE_PAID]: async (envelope, tx) => {
      await tx.query(
        `UPDATE applicant_allocation_inputs
         SET eligible_for_allocation = true, updated_at = NOW()
         WHERE applicant_id = $1`,
        [envelope.payload.applicantId],
      );
    },
    [EVENT_TYPES.CANDIDATE_PHOTO_UPDATED]: async (envelope, tx) => {
      const applicantId = String(envelope.payload.applicantId);
      const photoObjectKey = String(envelope.payload.photoObjectKey);
      const photoSha256 = String(envelope.payload.photoSha256);

      await tx.query(
        `UPDATE applicant_allocation_inputs
         SET photo_object_key = $2, photo_sha256 = $3, updated_at = NOW()
         WHERE applicant_id = $1`,
        [applicantId, photoObjectKey, photoSha256],
      );

      // Scenario 5: If applicant already has an active seat & admit card, regenerate ONLY theirs with priority 1
      const seatRes = await tx.query(
        `SELECT sa.id AS seat_assignment_id,
                GREATEST(
                  COALESCE(ac.active_version, 0),
                  COALESCE((SELECT MAX(version_no) FROM admit_card_versions WHERE applicant_id = $1), 0)
                ) AS latest_version
         FROM seat_assignments sa
         LEFT JOIN admit_cards ac ON ac.applicant_id = sa.applicant_id
         WHERE sa.applicant_id = $1 AND sa.status = 'ACTIVE'
         LIMIT 1`,
        [applicantId],
      );
      if ((seatRes.rowCount ?? 0) > 0) {
        const seat = seatRes.rows[0];
        const nextVer = Number(seat.latest_version) + 1;
        await tx.query(
          `UPDATE admit_cards SET status = 'PENDING', updated_at = NOW() WHERE applicant_id = $1`,
          [applicantId],
        );
        await enqueueDurableJob(tx, {
          queueName: QUEUE_NAMES.ADMIT_CARD,
          jobName: 'regenerate-photo-admit-card',
          jobId: deterministicJobId.admitCard(applicantId, nextVer),
          priority: 1, // Jumps ahead of priority 10 bulk run!
          payload: {
            applicantId,
            seatAssignmentId: String(seat.seat_assignment_id),
            versionNo: nextVer,
            correlationId: envelope.correlationId,
          },
        });
      }
    },
  },
  onError: (err) => logger.error('StreamConsumer error', { error: String(err) }),
});

const allocationWorker = createWorker<{ correlationId?: string }>(
  QUEUE_NAMES.ALLOCATION,
  async (job) => {
    const out = await runBulkAllocation(pool, job.data.correlationId || 'worker-alloc');
    await pool.query(`UPDATE job_dispatches SET status = 'COMPLETED' WHERE job_id = $1`, [job.id]);
    logger.info('Executed allocation job', { jobId: job.id, result: out });
    return out;
  },
  bullConnection,
  { concurrency: 1 },
);

const admitCardWorker = createWorker<{
  applicantId: string;
  seatAssignmentId: string;
  versionNo: number;
  correlationId?: string;
}>(
  QUEUE_NAMES.ADMIT_CARD,
  async (job) => {
    const out = await generateAdmitCardForApplicant(
      pool,
      minio,
      { photos: env.minio!.buckets.photos, admitCards: env.minio!.buckets.admitCards },
      env.qrHmacSecret!,
      {
        applicantId: job.data.applicantId,
        seatAssignmentId: job.data.seatAssignmentId,
        versionNo: job.data.versionNo,
        correlationId: job.data.correlationId || 'worker-admit',
      },
    );
    await pool.query(`UPDATE job_dispatches SET status = 'COMPLETED' WHERE job_id = $1`, [job.id]);
    logger.info('Generated admit card PDF + QR', { jobId: job.id, versionNo: out.versionNo });
    return out;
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
  await allocationWorker.close();
  await admitCardWorker.close();
  await allocationQueue.close();
  await admitCardQueue.close();
  await pool.end();
  streamRedis.disconnect();
  bullConnection.disconnect();
  process.exit(0);
};

process.on('SIGTERM', () => void shutdown());
process.on('SIGINT', () => void shutdown());
