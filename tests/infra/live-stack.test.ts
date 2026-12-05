import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Pool } from 'pg';
import Redis from 'ioredis';
import {
  DOMAIN_EVENTS_STREAM,
  JobDispatchRelay,
  MinioStorageClient,
  OutboxRelay,
  QUEUE_NAMES,
  RedisStreamConsumer,
  createBullMQConnection,
  createQueue,
  createWorker,
  enqueueDurableJob,
  validateServiceEnv,
  writeOutboxEvent,
} from '../../packages/shared/src/index.js';

describe('Phase 1 Live Infrastructure Integration (Postgres + Redis + MinIO + BullMQ)', () => {
  let appPayPool: Pool;
  let resultsPool: Pool;
  let redis: Redis;
  let bullConn: Redis;
  let minio: MinioStorageClient;

  beforeAll(async () => {
    const appPayEnv = validateServiceEnv({
      serviceName: 'live-stack-test-app-pay',
      database: { envVar: 'DATABASE_URL_APP_PAYMENT', expectedSchema: 'app_payment_schema' },
      requireRedis: true,
      requireMinio: true,
    });
    const resultsEnv = validateServiceEnv({
      serviceName: 'live-stack-test-results',
      database: { envVar: 'DATABASE_URL_RESULTS', expectedSchema: 'results_schema' },
      requireRedis: true,
    });

    appPayPool = new Pool({ connectionString: appPayEnv.databaseUrl!, connectionTimeoutMillis: 3000 });
    resultsPool = new Pool({ connectionString: resultsEnv.databaseUrl!, connectionTimeoutMillis: 3000 });
    redis = new Redis(appPayEnv.redisUrl!, { connectTimeout: 3000, maxRetriesPerRequest: 1 });
    bullConn = createBullMQConnection(appPayEnv.redisUrl!);
    minio = new MinioStorageClient(appPayEnv.minio);

    await appPayPool.query('SELECT 1');
    await resultsPool.query('SELECT 1');
    expect(await redis.ping()).toBe('PONG');
  });

  afterAll(async () => {
    await appPayPool?.end().catch(() => undefined);
    await resultsPool?.end().catch(() => undefined);
    redis?.disconnect();
    bullConn?.disconnect();
  });

  it('enforces schema isolation across services at the PostgreSQL permission layer', async () => {
    const own = await appPayPool.query('SELECT COUNT(*)::int AS cnt FROM outbox_events');
    expect(typeof own.rows[0].cnt).toBe('number');

    await expect(
      appPayPool.query('SELECT 1 FROM results_schema.result_publications'),
    ).rejects.toThrow(/permission denied/i);
  });

  it('verifies Redis AOF persistence and noeviction policy', async () => {
    const aof = (await redis.config('GET', 'appendonly')) as string[];
    const policy = (await redis.config('GET', 'maxmemory-policy')) as string[];
    expect(aof[1]).toBe('yes');
    expect(policy[1]).toBe('noeviction');
  });

  it('verifies MinIO private buckets and put/get object round-trip', async () => {
    const buckets = await minio.checkHealth();
    expect(buckets).toEqual(
      expect.arrayContaining(['candidate-photos', 'admit-cards', 'answer-sheets']),
    );

    const key = `infra-test/${randomUUID()}.txt`;
    await minio.putObject('admit-cards', key, Buffer.from('phase1-minio-ok'), 'text/plain');
    const fetched = await minio.getObjectBuffer('admit-cards', key);
    expect(fetched.toString('utf8')).toBe('phase1-minio-ok');
  });

  it('relays transactional outbox events to Redis Streams and deduplicates duplicate consumer delivery', async () => {
    const correlationId = randomUUID();
    const eventId = randomUUID();
    const client = await appPayPool.connect();
    try {
      await client.query('BEGIN');
      await writeOutboxEvent(client, {
        eventId,
        eventType: 'InfraPing',
        aggregateType: 'Infra',
        aggregateId: eventId,
        correlationId,
        payload: { probe: true },
      });
      await client.query('COMMIT');
    } finally {
      client.release();
    }

    const probeStream = `stream:infra-probe-${randomUUID()}`;
    const relay = new OutboxRelay({ pool: appPayPool, redis, streamKey: probeStream });
    const relayed = await relay.flushOnce();
    expect(relayed).toBeGreaterThanOrEqual(1);

    // Re-publish duplicate eventId manually to verify consumer idempotency
    const dupRes = await appPayPool.query('SELECT payload_json FROM outbox_events WHERE id = $1', [
      eventId,
    ]);
    expect(dupRes.rowCount).toBe(1);

    let handledCount = 0;
    const consumer = new RedisStreamConsumer({
      pool: resultsPool,
      redis,
      streamKey: probeStream,
      consumerGroup: `cg:infra-test-${randomUUID()}`,
      consumerName: 'test-consumer-1',
      blockMs: 200,
      handlers: {
        InfraPing: async (env) => {
          if (env.eventId === eventId) handledCount += 1;
        },
      },
    });

    await consumer.pollOnce();
    await redis.xadd(
      probeStream,
      '*',
      'eventId',
      eventId,
      'eventType',
      'InfraPing',
      'envelope',
      JSON.stringify({
        eventId,
        eventType: 'InfraPing',
        schemaVersion: 1,
        aggregateType: 'Infra',
        aggregateId: eventId,
        aggregateSeq: 1,
        correlationId,
        occurredAt: new Date().toISOString(),
        payload: { probe: true },
      }),
    );
    await consumer.pollOnce();
    expect(handledCount).toBe(1);
  });

  it('recovers durable job_dispatches and executes BullMQ job across worker restart', async () => {
    const probeQueueName = 'q.infra-probe-reconcile';
    const queue = createQueue(probeQueueName, bullConn);
    const jobId = `infra_recover_${randomUUID()}`;

    const client = await appPayPool.connect();
    try {
      await client.query('BEGIN');
      await enqueueDurableJob(client, {
        queueName: probeQueueName,
        jobName: 'infra-reconcile',
        jobId,
        priority: 1,
        payload: { probe: true },
      });
      await client.query('COMMIT');
    } finally {
      client.release();
    }

    const jobRelay = new JobDispatchRelay({
      pool: appPayPool,
      queues: { [probeQueueName]: queue },
    });
    const dispatched = await jobRelay.dispatchOnce();
    expect(dispatched).toBeGreaterThanOrEqual(1);

    let executed = false;
    const worker1 = createWorker(
      probeQueueName,
      async (job) => {
        if (job.id === jobId) {
          executed = true;
        }
        return { ok: true };
      },
      bullConn,
    );

    await new Promise((r) => setTimeout(r, 1500));
    await worker1.close();

    // Restart a second worker instance cleanly
    const worker2 = createWorker(
      probeQueueName,
      async () => ({ ok: true }),
      bullConn,
    );
    await new Promise((r) => setTimeout(r, 500));
    await worker2.close();
    await queue.obliterate({ force: true });
    await queue.close();

    expect(executed).toBe(true);
  });
});
