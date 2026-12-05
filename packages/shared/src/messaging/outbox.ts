import type { Pool, PoolClient } from 'pg';
import type Redis from 'ioredis';
import { createEventEnvelope, type CreateEventInput, type DomainEventEnvelope } from '../events/envelope.js';

export const DOMAIN_EVENTS_STREAM = 'stream:domain-events';
export const DOMAIN_EVENTS_DLQ_STREAM = 'stream:domain-events-dlq';

export interface SqlExecutor {
  query: (text: string, values?: unknown[]) => Promise<{ rows: Record<string, unknown>[]; rowCount: number | null }>;
}

/**
 * Persists a domain event inside the caller's active PostgreSQL transaction.
 * Guarantees service state and announced event never diverge on crashes.
 */
export async function writeOutboxEvent<TPayload extends Record<string, unknown>>(
  tx: SqlExecutor,
  input: CreateEventInput<TPayload>,
): Promise<DomainEventEnvelope<TPayload>> {
  const envelope = createEventEnvelope(input);
  await tx.query(
    `INSERT INTO outbox_events (
      id, event_type, schema_version, aggregate_type, aggregate_id,
      aggregate_seq, correlation_id, causation_id, payload_json, status, occurred_at
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, 'PENDING', $10)`,
    [
      envelope.eventId,
      envelope.eventType,
      envelope.schemaVersion,
      envelope.aggregateType,
      envelope.aggregateId,
      envelope.aggregateSeq,
      envelope.correlationId,
      envelope.causationId,
      JSON.stringify(envelope.payload),
      envelope.occurredAt,
    ],
  );
  return envelope;
}

export interface OutboxRelayOptions {
  pool: Pool;
  redis: Redis;
  streamKey?: string;
  batchSize?: number;
  pollIntervalMs?: number;
  maxStreamLength?: number;
  onError?: (err: unknown) => void;
}

interface OutboxRow {
  id: string;
  event_type: string;
  schema_version: number;
  aggregate_type: string;
  aggregate_id: string;
  aggregate_seq: string | number;
  correlation_id: string;
  causation_id: string | null;
  payload_json: Record<string, unknown>;
  occurred_at: Date | string;
}

export class OutboxRelay {
  private readonly pool: Pool;
  private readonly redis: Redis;
  private readonly streamKey: string;
  private readonly batchSize: number;
  private readonly pollIntervalMs: number;
  private readonly maxStreamLength: number;
  private readonly onError?: (err: unknown) => void;
  private timer: NodeJS.Timeout | null = null;
  private running = false;

  constructor(options: OutboxRelayOptions) {
    this.pool = options.pool;
    this.redis = options.redis;
    this.streamKey = options.streamKey ?? DOMAIN_EVENTS_STREAM;
    this.batchSize = options.batchSize ?? 100;
    this.pollIntervalMs = options.pollIntervalMs ?? 200;
    this.maxStreamLength = options.maxStreamLength ?? 500_000;
    this.onError = options.onError;
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    const loop = async () => {
      if (!this.running) return;
      try {
        await this.flushOnce();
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

  /**
   * Claims pending outbox rows with SKIP LOCKED, publishes each to Redis Streams,
   * and marks rows PUBLISHED. If crashed between XADD and COMMIT, the next poll
   * re-publishes with the same eventId (absorbed by consumer idempotency).
   */
  async flushOnce(): Promise<number> {
    const client: PoolClient = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const res = await client.query<OutboxRow>(
        `SELECT id, event_type, schema_version, aggregate_type, aggregate_id,
                aggregate_seq, correlation_id, causation_id, payload_json, occurred_at
         FROM outbox_events
         WHERE status = 'PENDING'
         ORDER BY occurred_at ASC
         LIMIT $1
         FOR UPDATE SKIP LOCKED`,
        [this.batchSize],
      );

      if (res.rows.length === 0) {
        await client.query('COMMIT');
        return 0;
      }

      const publishedIds: string[] = [];
      for (const row of res.rows) {
        const envelope = createEventEnvelope({
          eventId: row.id,
          eventType: row.event_type,
          schemaVersion: Number(row.schema_version),
          aggregateType: row.aggregate_type,
          aggregateId: row.aggregate_id,
          aggregateSeq: Number(row.aggregate_seq),
          correlationId: row.correlation_id,
          causationId: row.causation_id,
          occurredAt: row.occurred_at instanceof Date ? row.occurred_at : new Date(row.occurred_at),
          payload: row.payload_json,
        });

        await this.redis.xadd(
          this.streamKey,
          'MAXLEN',
          '~',
          String(this.maxStreamLength),
          '*',
          'eventId',
          envelope.eventId,
          'eventType',
          envelope.eventType,
          'envelope',
          JSON.stringify(envelope),
        );
        publishedIds.push(row.id);
      }

      await client.query(
        `UPDATE outbox_events
         SET status = 'PUBLISHED', published_at = NOW()
         WHERE id = ANY($1::uuid[])`,
        [publishedIds],
      );

      await client.query('COMMIT');
      return publishedIds.length;
    } catch (err) {
      await client.query('ROLLBACK').catch(() => undefined);
      throw err;
    } finally {
      client.release();
    }
  }
}
