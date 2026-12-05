import { randomUUID } from 'node:crypto';
import type { Queue } from 'bullmq';
import type Redis from 'ioredis';
import type { Pool } from 'pg';
import { describe, expect, it } from 'vitest';
import {
  DOMAIN_EVENTS_DLQ_STREAM,
  DOMAIN_EVENTS_STREAM,
  JobDispatchRelay,
  OutboxRelay,
  QUEUE_NAMES,
  RedisStreamConsumer,
  createEventEnvelope,
  deterministicJobId,
} from '../../packages/shared/src/index.js';

describe('Phase 1 Relay, Stream Consumer & Deterministic Job IDs (In-Memory Contract)', () => {
  it('OutboxRelay flushes PENDING rows via SKIP LOCKED and rolls back on Redis failure', async () => {
    const evtId = randomUUID();
    const outboxRows = [
      {
        id: evtId,
        event_type: 'ExamFeePaid',
        schema_version: 1,
        aggregate_type: 'FeeObligation',
        aggregate_id: 'obl-1',
        aggregate_seq: 1,
        correlation_id: 'corr-outbox-1',
        causation_id: null,
        payload_json: { applicantId: 'app-1', amountPaise: 50000 },
        status: 'PENDING',
        occurred_at: new Date('2026-12-05T10:00:00.000Z'),
      },
    ];

    let committed = false;
    let rolledBack = false;
    let shouldFailXadd = true;
    const xaddCalls: unknown[][] = [];

    const mockPool = {
      connect: async () => ({
        query: async (sql: string, params?: unknown[]) => {
          if (sql === 'BEGIN') return { rows: [], rowCount: 0 };
          if (sql === 'COMMIT') {
            committed = true;
            return { rows: [], rowCount: 0 };
          }
          if (sql === 'ROLLBACK') {
            rolledBack = true;
            return { rows: [], rowCount: 0 };
          }
          if (sql.includes('FROM outbox_events') && sql.includes('FOR UPDATE SKIP LOCKED')) {
            return { rows: outboxRows.filter((r) => r.status === 'PENDING'), rowCount: 1 };
          }
          if (sql.includes('UPDATE outbox_events')) {
            const ids = (params?.[0] as string[]) ?? [];
            for (const row of outboxRows) {
              if (ids.includes(row.id)) row.status = 'PUBLISHED';
            }
            return { rows: [], rowCount: ids.length };
          }
          return { rows: [], rowCount: 0 };
        },
        release: () => undefined,
      }),
    } as unknown as Pool;

    const mockRedis = {
      xadd: async (...args: unknown[]) => {
        if (shouldFailXadd) throw new Error('Redis temporarily unavailable');
        xaddCalls.push(args);
        return '1733400000000-0';
      },
    } as unknown as Redis;

    const relay = new OutboxRelay({ pool: mockPool, redis: mockRedis });

    await expect(relay.flushOnce()).rejects.toThrow(/Redis temporarily unavailable/);
    expect(rolledBack).toBe(true);
    expect(outboxRows[0].status).toBe('PENDING');

    shouldFailXadd = false;
    committed = false;
    const count = await relay.flushOnce();
    expect(count).toBe(1);
    expect(committed).toBe(true);
    expect(outboxRows[0].status).toBe('PUBLISHED');
    expect(xaddCalls).toHaveLength(1);
    expect(xaddCalls[0][0]).toBe(DOMAIN_EVENTS_STREAM);
    expect(xaddCalls[0]).toContain(evtId);
  });

  it('JobDispatchRelay handles deterministic enqueueing, transient retry backoff, terminal FAILED, and unknown queues', async () => {
    const job1 = {
      id: randomUUID(),
      queue_name: QUEUE_NAMES.ADMIT_CARD,
      job_name: 'generate-admit-card',
      job_id: deterministicJobId.admitCard('app-1', 2),
      priority: 1,
      payload_json: { applicantId: 'app-1', versionNo: 2 },
      attempts: 0,
      status: 'PENDING' as 'PENDING' | 'ENQUEUED' | 'FAILED',
      next_retry_at: null as string | null,
    };
    const badQueueJob = {
      id: randomUUID(),
      queue_name: 'q.unknown',
      job_name: 'bad',
      job_id: 'bad_1',
      priority: 5,
      payload_json: {},
      attempts: 1,
      status: 'PENDING' as 'PENDING' | 'ENQUEUED' | 'FAILED',
      next_retry_at: null as string | null,
    };

    const rows = [job1, badQueueJob];
    let failEnqueue = true;
    const addedJobs: Array<{ name: string; opts: unknown }> = [];

    const mockPool = {
      connect: async () => ({
        query: async (sql: string, params?: unknown[]) => {
          if (sql === 'BEGIN' || sql === 'COMMIT' || sql === 'ROLLBACK') {
            return { rows: [], rowCount: 0 };
          }
          if (sql.includes('FROM job_dispatches') && sql.includes('FOR UPDATE SKIP LOCKED')) {
            return { rows: rows.filter((r) => r.status === 'PENDING'), rowCount: 2 };
          }
          if (sql.includes("SET status = 'ENQUEUED'")) {
            const target = rows.find((r) => r.id === params?.[0]);
            if (target) target.status = 'ENQUEUED';
            return { rows: [], rowCount: 1 };
          }
          if (sql.includes('SET attempts = $2')) {
            const target = rows.find((r) => r.id === params?.[0]);
            if (target) {
              target.attempts = Number(params?.[1]);
              target.status = params?.[2] as 'PENDING' | 'FAILED';
              target.next_retry_at = target.status === 'FAILED' ? null : String(params?.[3]);
            }
            return { rows: [], rowCount: 1 };
          }
          return { rows: [], rowCount: 0 };
        },
        release: () => undefined,
      }),
    } as unknown as Pool;

    const mockQueue = {
      add: async (name: string, _data: unknown, opts: unknown) => {
        if (failEnqueue) throw new Error('BullMQ Redis timeout');
        addedJobs.push({ name, opts });
        return { id: (opts as { jobId: string }).jobId };
      },
    } as unknown as Queue;

    const errors: unknown[] = [];
    const relay = new JobDispatchRelay({
      pool: mockPool,
      queues: { [QUEUE_NAMES.ADMIT_CARD]: mockQueue },
      maxAttempts: 2,
      onError: (err) => errors.push(err),
    });

    // Pass 1: transient failure on job1 (attempts -> 1, stays PENDING with backoff) & terminal failure on badQueueJob (attempts -> 2, status -> FAILED)
    const firstEnqueued = await relay.dispatchOnce();
    expect(firstEnqueued).toBe(0);
    expect(job1.attempts).toBe(1);
    expect(job1.status).toBe('PENDING');
    expect(job1.next_retry_at).toBe('2000');
    expect(badQueueJob.attempts).toBe(2);
    expect(badQueueJob.status).toBe('FAILED');
    expect(errors).toHaveLength(2);

    // Pass 2: BullMQ recovers -> job1 enqueued with deterministic jobId & priority 1
    failEnqueue = false;
    const secondEnqueued = await relay.dispatchOnce();
    expect(secondEnqueued).toBe(1);
    expect(job1.status).toBe('ENQUEUED');
    expect(addedJobs).toEqual([
      {
        name: 'generate-admit-card',
        opts: { jobId: 'admit_app-1_v2', priority: 1 },
      },
    ]);
  });

  it('RedisStreamConsumer recovers pending entries, ignores trimmed entries, deduplicates repeats, and DLQs exhausted failures', async () => {
    const processedEventIds = new Set<string>();
    const retryCounts = new Map<string, number>();
    const ackedIds: string[] = [];
    const dlqEntries: unknown[][] = [];

    const evtPending = createEventEnvelope({
      eventType: 'ExamFeePaid',
      aggregateType: 'FeeObligation',
      aggregateId: 'obl-pending',
      correlationId: 'corr-pending',
      payload: { ok: true },
    });
    const evtDup = createEventEnvelope({
      eventType: 'ExamFeePaid',
      aggregateType: 'FeeObligation',
      aggregateId: 'obl-dup',
      correlationId: 'corr-dup',
      payload: { dup: true },
    });
    const evtPoison = createEventEnvelope({
      eventType: 'PoisonEvent',
      aggregateType: 'Test',
      aggregateId: 'poison-1',
      correlationId: 'corr-poison',
      payload: {},
    });

    let stagedInserts = new Set<string>();
    const mockPool = {
      connect: async () => ({
        query: async (sql: string, params?: unknown[]) => {
          if (sql === 'BEGIN') {
            stagedInserts = new Set(processedEventIds);
            return { rows: [], rowCount: 0 };
          }
          if (sql === 'COMMIT') {
            processedEventIds.clear();
            for (const id of stagedInserts) processedEventIds.add(id);
            return { rows: [], rowCount: 0 };
          }
          if (sql === 'ROLLBACK') {
            stagedInserts.clear();
            return { rows: [], rowCount: 0 };
          }
          if (sql.includes('INSERT INTO processed_events')) {
            const eventId = String(params?.[0]);
            if (stagedInserts.has(eventId)) {
              return { rows: [], rowCount: 0 };
            }
            stagedInserts.add(eventId);
            return { rows: [{ event_id: eventId }], rowCount: 1 };
          }
          return { rows: [], rowCount: 0 };
        },
        release: () => undefined,
      }),
    } as unknown as Pool;

    let pollRound = 0;
    const mockRedis = {
      xgroup: async () => 'OK',
      xautoclaim: async () => {
        if (pollRound === 0) {
          return [
            '0-0',
            [
              ['100-0', null], // trimmed stream entry edge case
              ['101-0', ['envelope', JSON.stringify(evtPending)]], // pending recovery
            ],
            [],
          ];
        }
        return ['0-0', [], []];
      },
      xreadgroup: async () => {
        if (pollRound === 0) {
          return [
            [
              DOMAIN_EVENTS_STREAM,
              [
                ['102-0', ['envelope', JSON.stringify(evtDup)]],
                ['103-0', ['envelope', JSON.stringify(evtDup)]], // duplicate delivery
                ['104-0', ['envelope', JSON.stringify(evtPoison)]],
              ],
            ],
          ];
        }
        return [
          [
            DOMAIN_EVENTS_STREAM,
            [['104-0', ['envelope', JSON.stringify(evtPoison)]]], // 2nd attempt hits maxDeliveries=2
          ],
        ];
      },
      xack: async (_stream: string, _group: string, id: string) => {
        ackedIds.push(id);
        return 1;
      },
      incr: async (key: string) => {
        const next = (retryCounts.get(key) ?? 0) + 1;
        retryCounts.set(key, next);
        return next;
      },
      expire: async () => 1,
      del: async (key: string) => {
        retryCounts.delete(key);
        return 1;
      },
      xadd: async (...args: unknown[]) => {
        dlqEntries.push(args);
        return '999-0';
      },
    } as unknown as Redis;

    let handledOkCount = 0;
    const consumer = new RedisStreamConsumer({
      pool: mockPool,
      redis: mockRedis,
      consumerGroup: 'cg:test',
      consumerName: 'worker-1',
      maxDeliveries: 2,
      handlers: {
        ExamFeePaid: async () => {
          handledOkCount += 1;
        },
        PoisonEvent: async () => {
          throw new Error('Poison payload failure');
        },
      },
    });

    await consumer.pollOnce();
    pollRound = 1;
    await consumer.pollOnce();

    // evtPending (1) + evtDup (1, duplicate ignored) = 2 handler executions
    expect(handledOkCount).toBe(2);
    // Trimmed entry '100-0' acked safely, '101-0', '102-0', '103-0' acked, '104-0' acked after DLQ on 2nd attempt
    expect(ackedIds).toEqual(['100-0', '101-0', '102-0', '103-0', '104-0']);
    // Poison event sent to DLQ stream after maxDeliveries=2, and rolled back from processed_events
    expect(dlqEntries).toHaveLength(1);
    expect(dlqEntries[0][0]).toBe(DOMAIN_EVENTS_DLQ_STREAM);
    expect(processedEventIds.has(evtPoison.eventId)).toBe(false);
  });

  it('generates collision-free, BullMQ-safe deterministic job IDs for every queue type', () => {
    const ids = [
      deterministicJobId.paymentReconcile('att-1'),
      deterministicJobId.allocationRun('run-1'),
      deterministicJobId.admitCard('app-1', 1),
      deterministicJobId.scanIngest('sheet-1'),
      deterministicJobId.scoringChunk(2, 3, 7),
      deterministicJobId.resultsBuild(4),
      deterministicJobId.notifSms('intent-1'),
      deterministicJobId.notifWhatsapp('intent-1'),
      deterministicJobId.deptWebhook('del-1'),
    ];

    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(id.includes(':')).toBe(false);
      expect(id.length).toBeGreaterThan(3);
    }
  });
});
