import type { Pool, PoolClient } from 'pg';
import type Redis from 'ioredis';
import { parseEventEnvelope, type DomainEventEnvelope } from '../events/envelope.js';
import type { SchemaUpcasterRegistry } from '../events/upcaster.js';
import { DOMAIN_EVENTS_DLQ_STREAM, DOMAIN_EVENTS_STREAM, type SqlExecutor } from './outbox.js';

export type StreamEventHandler = (
  envelope: DomainEventEnvelope,
  tx: SqlExecutor,
  streamId: string,
) => Promise<void>;

export interface StreamConsumerOptions {
  pool: Pool;
  redis: Redis;
  consumerGroup: string;
  consumerName: string;
  streamKey?: string;
  dlqStreamKey?: string;
  upcaster?: SchemaUpcasterRegistry;
  targetVersions?: Record<string, number>;
  handlers: Record<string, StreamEventHandler>;
  batchSize?: number;
  blockMs?: number;
  claimIdleMs?: number;
  maxDeliveries?: number;
  onError?: (err: unknown) => void;
}

type RawStreamEntry = [id: string, fields: string[]];

export class RedisStreamConsumer {
  private readonly pool: Pool;
  private readonly redis: Redis;
  private readonly consumerGroup: string;
  private readonly consumerName: string;
  private readonly streamKey: string;
  private readonly dlqStreamKey: string;
  private readonly upcaster?: SchemaUpcasterRegistry;
  private readonly targetVersions: Record<string, number>;
  private readonly handlers: Record<string, StreamEventHandler>;
  private readonly batchSize: number;
  private readonly blockMs: number;
  private readonly claimIdleMs: number;
  private readonly maxDeliveries: number;
  private readonly onError?: (err: unknown) => void;
  private running = false;
  private loopPromise: Promise<void> | null = null;

  constructor(options: StreamConsumerOptions) {
    this.pool = options.pool;
    this.redis = options.redis;
    this.consumerGroup = options.consumerGroup;
    this.consumerName = options.consumerName;
    this.streamKey = options.streamKey ?? DOMAIN_EVENTS_STREAM;
    this.dlqStreamKey = options.dlqStreamKey ?? DOMAIN_EVENTS_DLQ_STREAM;
    this.upcaster = options.upcaster;
    this.targetVersions = options.targetVersions ?? {};
    this.handlers = options.handlers;
    this.batchSize = options.batchSize ?? 50;
    this.blockMs = options.blockMs ?? 1000;
    const envStaleMs = process.env.DISPATCH_STALE_MS ? Number(process.env.DISPATCH_STALE_MS) : 15_000;
    this.claimIdleMs = options.claimIdleMs ?? (Number.isFinite(envStaleMs) && envStaleMs > 0 ? envStaleMs : 15_000);
    this.maxDeliveries = options.maxDeliveries ?? 5;
    this.onError = options.onError;
  }

  async ensureGroup(): Promise<void> {
    try {
      await this.redis.xgroup('CREATE', this.streamKey, this.consumerGroup, '0', 'MKSTREAM');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.includes('BUSYGROUP')) {
        throw err;
      }
    }
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.loopPromise = (async () => {
      await this.ensureGroup();
      while (this.running) {
        try {
          await this.pollOnce();
        } catch (err) {
          this.onError?.(err);
          await new Promise((r) => setTimeout(r, 500));
        }
      }
    })();
  }

  async stop(): Promise<void> {
    this.running = false;
    await this.loopPromise;
  }

  async pollOnce(): Promise<number> {
    await this.ensureGroup();
    let processed = 0;

    // 1. Reclaim stalled entries from crashed consumers
    const claimed = (await this.redis.xautoclaim(
      this.streamKey,
      this.consumerGroup,
      this.consumerName,
      this.claimIdleMs,
      '0-0',
      'COUNT',
      this.batchSize,
    )) as [string, RawStreamEntry[]];

    if (Array.isArray(claimed?.[1]) && claimed[1].length > 0) {
      for (const entry of claimed[1]) {
        if (!Array.isArray(entry?.[1])) {
          await this.redis.xack(this.streamKey, this.consumerGroup, entry[0]);
          continue;
        }
        await this.processEntry(entry[0], entry[1]);
        processed += 1;
      }
    }

    // 2. Read new unread entries
    const streams = (await this.redis.xreadgroup(
      'GROUP',
      this.consumerGroup,
      this.consumerName,
      'COUNT',
      this.batchSize,
      'BLOCK',
      this.blockMs,
      'STREAMS',
      this.streamKey,
      '>',
    )) as [string, RawStreamEntry[]][] | null;

    if (streams) {
      for (const [, entries] of streams) {
        for (const entry of entries) {
          await this.processEntry(entry[0], entry[1]);
          processed += 1;
        }
      }
    }

    return processed;
  }

  private async processEntry(streamId: string, fields: string[]): Promise<void> {
    const fieldMap: Record<string, string> = {};
    for (let i = 0; i < fields.length; i += 2) {
      fieldMap[fields[i]] = fields[i + 1];
    }

    const rawEnvelope = fieldMap.envelope;
    if (!rawEnvelope) {
      await this.sendToDlq(streamId, fields, 'MISSING_ENVELOPE_FIELD');
      await this.redis.xack(this.streamKey, this.consumerGroup, streamId);
      return;
    }

    let envelope: DomainEventEnvelope;
    try {
      envelope = parseEventEnvelope(rawEnvelope);
      const targetVersion = this.targetVersions[envelope.eventType];
      if (targetVersion && this.upcaster) {
        envelope = this.upcaster.upcast(envelope, targetVersion);
      }
    } catch (err) {
      await this.sendToDlq(
        streamId,
        fields,
        `ENVELOPE_PARSE_OR_UPCAST_FAILED: ${err instanceof Error ? err.message : String(err)}`,
      );
      await this.redis.xack(this.streamKey, this.consumerGroup, streamId);
      return;
    }

    const handler = this.handlers[envelope.eventType] ?? this.handlers['*'];
    if (!handler) {
      // Consumer does not subscribe to this event type; ack immediately.
      await this.redis.xack(this.streamKey, this.consumerGroup, streamId);
      return;
    }

    const retryKey = `stream:retries:${this.consumerGroup}:${streamId}`;
    const client: PoolClient = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const dedup = await client.query(
        `INSERT INTO processed_events (event_id, consumer_group)
         VALUES ($1, $2)
         ON CONFLICT (event_id, consumer_group) DO NOTHING
         RETURNING event_id`,
        [envelope.eventId, this.consumerGroup],
      );

      if ((dedup.rowCount ?? 0) === 0) {
        await client.query('COMMIT');
        await this.redis.del(retryKey);
        await this.redis.xack(this.streamKey, this.consumerGroup, streamId);
        return;
      }

      await handler(envelope, client, streamId);
      await client.query('COMMIT');
      await this.redis.del(retryKey);
      await this.redis.xack(this.streamKey, this.consumerGroup, streamId);
    } catch (err) {
      await client.query('ROLLBACK').catch(() => undefined);
      const deliveries = await this.redis.incr(retryKey);
      await this.redis.expire(retryKey, 86_400);

      if (deliveries >= this.maxDeliveries) {
        await this.sendToDlq(
          streamId,
          fields,
          `MAX_DELIVERIES_EXCEEDED (${deliveries}): ${err instanceof Error ? err.message : String(err)}`,
        );
        await this.redis.del(retryKey);
        await this.redis.xack(this.streamKey, this.consumerGroup, streamId);
      } else {
        this.onError?.(err);
      }
    } finally {
      client.release();
    }
  }

  private async sendToDlq(streamId: string, fields: string[], reason: string): Promise<void> {
    await this.redis.xadd(
      this.dlqStreamKey,
      '*',
      'sourceStream',
      this.streamKey,
      'sourceStreamId',
      streamId,
      'consumerGroup',
      this.consumerGroup,
      'reason',
      reason,
      'rawFields',
      JSON.stringify(fields),
      'failedAt',
      new Date().toISOString(),
    );
  }
}
