import type { Pool } from 'pg';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  EVENT_TYPES,
  verifyDepartmentWebhook,
  type DomainEventEnvelope,
} from '../../packages/shared/src/index.js';
import { processObjectionUpheldRefund } from '../../services/app-payment/src/domain/paymentCore.js';
import {
  deliverDepartmentWebhook,
  reconcileReceiptsAndFallback,
} from '../../services/notification/src/domain/notificationEngine.js';

const WEBHOOK_SECRET = 'dept-webhook-secret-test-32-chars-minimum';

describe('Notification Receipt Fallback, Signed Dept Webhooks & Upheld Objection Refunds', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('reconciles WhatsApp DELIVERED receipts and fails over SMS silent drops to WhatsApp exactly once (Scenarios 13 & 17)', async () => {
    const queries: Array<{ sql: string; params?: unknown[] }> = [];
    const mockClient = {
      query: vi.fn(async (sql: string, params?: unknown[]) => {
        queries.push({ sql, params });
        if (sql.includes('INSERT INTO channel_dispatches')) {
          // Simulate idempotent insert returning 1 row for intent-sms-drop and 0 rows for intent-already-fb
          const intentId = params?.[1];
          return intentId === 'intent-sms-drop'
            ? { rows: [{ id: 'wa-disp-1' }], rowCount: 1 }
            : { rows: [], rowCount: 0 };
        }
        return { rows: [], rowCount: 1 };
      }),
      release: vi.fn(),
    };

    const mockPool = {
      connect: vi.fn(async () => mockClient),
      query: vi.fn(async () => ({
        rows: [
          {
            id: 'disp-wa-1',
            intent_id: 'intent-wa-ok',
            channel: 'WHATSAPP',
            provider_msg_id: 'wa_msg_1',
            receipt_deadline_at: new Date(Date.now() + 60_000).toISOString(),
            applicant_id: 'cand-1',
          },
          {
            id: 'disp-sms-1',
            intent_id: 'intent-sms-drop',
            channel: 'SMS',
            provider_msg_id: 'sms_msg_drop',
            receipt_deadline_at: new Date(Date.now() + 60_000).toISOString(),
            applicant_id: 'cand-2',
          },
          {
            id: 'disp-sms-2',
            intent_id: 'intent-already-fb',
            channel: 'SMS',
            provider_msg_id: 'sms_msg_drop_2',
            receipt_deadline_at: new Date(Date.now() + 60_000).toISOString(),
            applicant_id: 'cand-3',
          },
        ],
        rowCount: 3,
      })),
    } as unknown as Pool;

    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        if (url.includes('wa_msg_1')) {
          return { ok: true, status: 200, json: async () => ({ status: 'DELIVERED' }) };
        }
        return { ok: true, status: 200, json: async () => ({ status: 'UNKNOWN' }) };
      }),
    );

    const out = await reconcileReceiptsAndFallback(mockPool, 'http://simulators:4006', false);
    expect(out.checked).toBe(3);
    expect(out.delivered).toBe(1);
    expect(out.fallenBackToWhatsapp).toBe(1);

    // Verify WhatsApp delivery marked notification_intents DELIVERED_AT_LEAST_ONCE
    expect(queries.some((q) => q.sql.includes("DELIVERED_AT_LEAST_ONCE") && q.params?.[0] === 'intent-wa-ok')).toBe(
      true,
    );
    // Verify exactly ONE durable WhatsApp fallback job was enqueued (intent-already-fb did not duplicate!)
    const enqueuedWaJobs = queries.filter((q) => q.sql.includes('INSERT INTO job_dispatches'));
    expect(enqueuedWaJobs).toHaveLength(1);
    expect(String(enqueuedWaJobs[0].params?.[1])).toBe('q.notif-whatsapp');
  });

  it('sends valid HMAC + Idempotency-Key headers on department webhooks and increments attempt_count once on 503 outage (Scenario 15)', async () => {
    const deliveryRow = {
      id: 'del-1',
      department_id: 'DEPT_REVENUE',
      revision_number: 1,
      idempotency_key: 'dept_DEPT_REVENUE_rev_1',
      status: 'PENDING',
      payload_json: { departmentId: 'DEPT_REVENUE', revisionNumber: 1, selections: [] },
      webhook_url: 'http://simulators:4006/sim/department/DEPT_REVENUE/webhook',
    };

    // Case 1: Healthy 200 delivery — verify HMAC & X-Pariksha-Idempotency-Key headers
    const poolOk = {
      query: vi.fn(async (sql: string) => {
        if (sql.includes('SELECT d.*, e.webhook_url')) {
          return { rows: [deliveryRow], rowCount: 1 };
        }
        return { rows: [], rowCount: 1 };
      }),
    } as unknown as Pool;

    const fetchOk = vi.fn(async (_url: string, init?: RequestInit) => {
      const headers = (init?.headers ?? {}) as Record<string, string>;
      const ts = Number(headers['x-pariksha-timestamp']);
      const sig = headers['x-pariksha-signature'];
      const idem = headers['x-pariksha-idempotency-key'];
      expect(idem).toBe('dept_DEPT_REVENUE_rev_1');
      expect(verifyDepartmentWebhook(ts, String(init?.body), sig, WEBHOOK_SECRET)).toBe(true);
      return { ok: true, status: 200, text: async () => 'ok' };
    });
    vi.stubGlobal('fetch', fetchOk);

    const okRes = await deliverDepartmentWebhook(poolOk, WEBHOOK_SECRET, 'del-1');
    expect(okRes).toEqual({ delivered: true, statusCode: 200 });

    // Case 2: 503 outage — verify status transitions to RETRYING with exactly ONE UPDATE (no double attempt increment)
    const updateCalls: string[] = [];
    const poolFail = {
      query: vi.fn(async (sql: string) => {
        if (sql.includes('SELECT d.*, e.webhook_url')) {
          return { rows: [deliveryRow], rowCount: 1 };
        }
        if (sql.includes('UPDATE department_deliveries')) {
          updateCalls.push(sql);
        }
        return { rows: [], rowCount: 1 };
      }),
    } as unknown as Pool;

    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: false, status: 503, text: async () => 'Department endpoint unavailable' })),
    );

    await expect(deliverDepartmentWebhook(poolFail, WEBHOOK_SECRET, 'del-1')).rejects.toThrow(
      /Department endpoint HTTP 503/,
    );
    expect(updateCalls).toHaveLength(1);
    expect(updateCalls[0]).toContain("SET status = 'RETRYING'");
  });

  it('refunds an upheld ₹100 objection fee exactly once even when ObjectiveObjectionResolved is replayed (Scenario 9 / Invariant 1)', async () => {
    let refundInserted = false;
    const tx = {
      query: vi.fn(async (sql: string) => {
        if (sql.includes('FROM fee_obligations')) {
          return {
            rows: [
              {
                id: 'ob-obj-1',
                settled_attempt_id: 'att-obj-1',
                amount_paise: 10000,
                status: 'PAID',
              },
            ],
            rowCount: 1,
          };
        }
        if (sql.includes('INSERT INTO refund_records')) {
          if (refundInserted) return { rows: [], rowCount: 0 };
          refundInserted = true;
          return { rows: [{ id: 'rf-1' }], rowCount: 1 };
        }
        return { rows: [], rowCount: 1 };
      }),
    };

    const fetchMock = vi.fn(async () => ({
      ok: true,
      status: 200,
      json: async () => ({ gatewayRefundId: 'rfnd_gw_999' }),
    }));
    vi.stubGlobal('fetch', fetchMock);

    const envelope: DomainEventEnvelope = {
      eventId: 'ev-obj-1',
      eventType: EVENT_TYPES.OBJECTIVE_OBJECTION_RESOLVED,
      schemaVersion: 1,
      occurredAt: new Date().toISOString(),
      correlationId: 'corr-obj-1',
      causationId: 'corr-obj-1',
      aggregateType: 'objection',
      aggregateId: 'obj-100',
      aggregateSeq: 1,
      payload: {
        objectionId: 'obj-100',
        applicantId: 'cand-1',
        resolution: 'UPHELD',
      },
    };

    // First delivery executes gateway refund once
    await processObjectionUpheldRefund({} as Pool, 'http://simulators:4006', envelope, tx);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Duplicate delivery / replay hits ON CONFLICT DO NOTHING and makes zero extra gateway refund calls
    await processObjectionUpheldRefund({} as Pool, 'http://simulators:4006', envelope, tx);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
