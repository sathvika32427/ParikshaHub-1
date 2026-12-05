import { Queue, Worker, type JobsOptions, type Processor, type WorkerOptions } from 'bullmq';
import Redis from 'ioredis';

export const QUEUE_NAMES = {
  PAYMENT_RECONCILE: 'q.payment-reconcile',
  ALLOCATION: 'q.allocation',
  ADMIT_CARD: 'q.admit-card',
  SCAN_INGEST: 'q.scan-ingest',
  SCAN_DLQ: 'q.scan-dlq',
  SCORING: 'q.scoring',
  RESULTS_BUILD: 'q.results-build',
  NOTIF_SMS: 'q.notif-sms',
  NOTIF_WHATSAPP: 'q.notif-whatsapp',
  DEPT_WEBHOOK: 'q.dept-webhook',
} as const;

export const deterministicJobId = {
  paymentReconcile: (attemptId: string) => `pay-reconcile_${attemptId}`,
  allocationRun: (runId: string) => `alloc_${runId}`,
  admitCard: (applicantId: string, versionNo: number) => `admit_${applicantId}_v${versionNo}`,
  scanIngest: (sheetId: string) => `scan_${sheetId}`,
  scoringChunk: (shiftId: number, keyVersion: number, chunkIdx: number) =>
    `score_s${shiftId}_k${keyVersion}_c${chunkIdx}`,
  resultsBuild: (revisionNumber: number) => `results-build_rev${revisionNumber}`,
  notifSms: (intentId: string) => `notif-sms_${intentId}`,
  notifWhatsapp: (intentId: string) => `notif-wa_${intentId}`,
  deptWebhook: (deliveryId: string) => `dept-wh_${deliveryId}`,
};

export function createBullMQConnection(redisUrl = process.env.REDIS_URL): Redis {
  if (!redisUrl) {
    throw new Error('Missing REDIS_URL for BullMQ connection');
  }
  return new Redis(redisUrl, {
    maxRetriesPerRequest: null,
    enableReadyCheck: true,
  });
}

export function createQueue(
  queueName: string,
  connection: Redis,
  defaultJobOptions?: JobsOptions,
): Queue {
  return new Queue(queueName, {
    connection,
    defaultJobOptions: {
      attempts: 5,
      backoff: {
        type: 'exponential',
        delay: 1000,
      },
      removeOnComplete: { count: 1000 },
      removeOnFail: false,
      ...defaultJobOptions,
    },
  });
}

export function createWorker<TData = Record<string, unknown>, TResult = unknown>(
  queueName: string,
  processor: Processor<TData, TResult>,
  connection: Redis,
  options?: Omit<WorkerOptions, 'connection'>,
): Worker<TData, TResult> {
  return new Worker<TData, TResult>(queueName, processor, {
    connection,
    concurrency: options?.concurrency ?? 5,
    lockDuration: options?.lockDuration ?? 30_000,
    stalledInterval: options?.stalledInterval ?? 10_000,
    ...options,
  });
}
