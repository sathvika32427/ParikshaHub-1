import { randomUUID } from 'node:crypto';
import type { Pool, PoolClient } from 'pg';
import type { Queue } from 'bullmq';
import type { SqlExecutor } from './outbox.js';

export interface DurableJobInput<TPayload extends Record<string, unknown>> {
  queueName: string;
  jobName: string;
  jobId: string;
  priority?: number;
  payload: TPayload;
}

/**
 * Records a BullMQ dispatch intent inside the same PostgreSQL transaction as
 * domain mutations and processed_events, preventing lost jobs on crashes.
 */
export async function enqueueDurableJob<TPayload extends Record<string, unknown>>(
  tx: SqlExecutor,
  input: DurableJobInput<TPayload>,
): Promise<{ inserted: boolean; jobId: string }> {
  const res = await tx.query(
    `INSERT INTO job_dispatches (
      id, queue_name, job_name, job_id, priority, payload_json, status, attempts
    ) VALUES ($1, $2, $3, $4, $5, $6::jsonb, 'PENDING', 0)
    ON CONFLICT (job_id) DO NOTHING
    RETURNING id`,
    [
      randomUUID(),
      input.queueName,
      input.jobName,
      input.jobId,
      input.priority ?? 10,
      JSON.stringify(input.payload),
    ],
  );
  return { inserted: (res.rowCount ?? 0) > 0, jobId: input.jobId };
}

interface JobDispatchRow {
  id: string;
  queue_name: string;
  job_name: string;
  job_id: string;
  priority: number;
  payload_json: Record<string, unknown>;
  attempts: number;
}

export interface JobDispatchRelayOptions {
  pool: Pool;
  queues: Record<string, Queue>;
  batchSize?: number;
  pollIntervalMs?: number;
  maxAttempts?: number;
  onError?: (err: unknown) => void;
}

export class JobDispatchRelay {
  private readonly pool: Pool;
  private readonly queues: Record<string, Queue>;
  private readonly batchSize: number;
  private readonly pollIntervalMs: number;
  private readonly maxAttempts: number;
  private readonly onError?: (err: unknown) => void;
  private timer: NodeJS.Timeout | null = null;
  private running = false;

  constructor(options: JobDispatchRelayOptions) {
    this.pool = options.pool;
    this.queues = options.queues;
    this.batchSize = options.batchSize ?? 100;
    this.pollIntervalMs = options.pollIntervalMs ?? 200;
    this.maxAttempts = options.maxAttempts ?? 10;
    this.onError = options.onError;
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    const loop = async () => {
      if (!this.running) return;
      try {
        await this.dispatchOnce();
      } catch (err) {
        this.onError?.(err);
      } finally {
        if (this.running) {
          this.timer = setTimeout(loop, this.pollIntervalMs);
        }
      }
    };
    void loop();
  }

  stop(): void {
    this.running = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  async dispatchOnce(): Promise<number> {
    const client: PoolClient = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const res = await client.query<JobDispatchRow>(
        `SELECT id, queue_name, job_name, job_id, priority, payload_json, attempts
         FROM job_dispatches
         WHERE status = 'PENDING'
           AND (next_retry_at IS NULL OR next_retry_at <= NOW())
         ORDER BY priority ASC, created_at ASC
         LIMIT $1
         FOR UPDATE SKIP LOCKED`,
        [this.batchSize],
      );

      if (res.rows.length === 0) {
        await client.query('COMMIT');
        return 0;
      }

      let enqueuedCount = 0;
      for (const row of res.rows) {
        try {
          const queue = this.queues[row.queue_name];
          if (!queue) {
            throw new Error(`No BullMQ Queue registered for ${row.queue_name}`);
          }
          await queue.add(row.job_name, row.payload_json, {
            jobId: row.job_id,
            priority: row.priority,
          });
          await client.query(
            `UPDATE job_dispatches
             SET status = 'ENQUEUED', enqueued_at = NOW()
             WHERE id = $1`,
            [row.id],
          );
          enqueuedCount += 1;
        } catch (err) {
          const nextAttempts = row.attempts + 1;
          const terminal = nextAttempts >= this.maxAttempts;
          const backoffMs = Math.min(60_000, 1000 * 2 ** Math.min(nextAttempts, 6));
          await client.query(
            `UPDATE job_dispatches
             SET attempts = $2,
                 status = $3,
                 next_retry_at = CASE WHEN $3 = 'FAILED' THEN NULL ELSE NOW() + ($4 || ' milliseconds')::interval END
             WHERE id = $1`,
            [row.id, nextAttempts, terminal ? 'FAILED' : 'PENDING', String(backoffMs)],
          );
          this.onError?.(err);
        }
      }

      await client.query('COMMIT');
      return enqueuedCount;
    } catch (err) {
      await client.query('ROLLBACK').catch(() => undefined);
      throw err;
    } finally {
      client.release();
    }
  }
}
