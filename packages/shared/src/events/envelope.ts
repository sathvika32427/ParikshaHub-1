import { randomUUID } from 'node:crypto';
import { z } from 'zod';

export const DomainEventEnvelopeSchema = z.object({
  eventId: z.string().uuid(),
  eventType: z.string().min(1),
  schemaVersion: z.number().int().positive(),
  aggregateType: z.string().min(1),
  aggregateId: z.string().min(1),
  aggregateSeq: z.number().int().nonnegative(),
  correlationId: z.string().min(1),
  causationId: z.string().nullable().optional(),
  occurredAt: z.string().datetime(),
  payload: z.record(z.string(), z.unknown()),
});

export type DomainEventEnvelope<TPayload extends Record<string, unknown> = Record<string, unknown>> =
  Omit<z.infer<typeof DomainEventEnvelopeSchema>, 'payload'> & {
    payload: TPayload;
  };

export interface CreateEventInput<TPayload extends Record<string, unknown>> {
  eventId?: string;
  eventType: string;
  schemaVersion?: number;
  aggregateType: string;
  aggregateId: string;
  aggregateSeq?: number;
  correlationId: string;
  causationId?: string | null;
  occurredAt?: Date | string;
  payload: TPayload;
}

export function createEventEnvelope<TPayload extends Record<string, unknown>>(
  input: CreateEventInput<TPayload>,
): DomainEventEnvelope<TPayload> {
  const occurredAtIso =
    input.occurredAt instanceof Date
      ? input.occurredAt.toISOString()
      : input.occurredAt ?? new Date().toISOString();

  const candidate = {
    eventId: input.eventId ?? randomUUID(),
    eventType: input.eventType,
    schemaVersion: input.schemaVersion ?? 1,
    aggregateType: input.aggregateType,
    aggregateId: input.aggregateId,
    aggregateSeq: input.aggregateSeq ?? 1,
    correlationId: input.correlationId,
    causationId: input.causationId ?? null,
    occurredAt: occurredAtIso,
    payload: input.payload,
  };

  DomainEventEnvelopeSchema.parse(candidate);
  return candidate;
}

export function parseEventEnvelope(raw: string | Record<string, unknown>): DomainEventEnvelope {
  const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
  return DomainEventEnvelopeSchema.parse(parsed) as DomainEventEnvelope;
}
