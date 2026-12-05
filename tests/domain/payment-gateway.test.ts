import { afterEach, describe, expect, it, vi } from 'vitest';
import { signAuthJwt } from '../../packages/shared/src/index.js';
import {
  DomainConflictError,
  initiatePaymentAttempt,
  processPaymentWebhook,
} from '../../services/app-payment/src/domain/paymentCore.js';
import {
  buildAllowedOrigins,
  createAttachAuthMiddleware,
  createCorsOriginValidator,
} from '../../services/gateway/src/middleware.js';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
  vi.restoreAllMocks();
});

describe('Payment Idempotency (Invariant 1) & Duplicate Capture Refund', () => {
  it('returns deduplicated=true on idempotency key reuse, backfills missing gateway order, and blocks cross-obligation key reuse', async () => {
    const queries: string[] = [];
    let attemptCreated = false;
    let storedAttempt = {
      id: 'att-1',
      obligation_id: 'ob-1',
      idempotency_key: 'idem-abc',
      gateway_order_id: null as string | null,
      amount_paise: 50000,
      status: 'INITIATED',
    };

    const fakeClient = {
      query: async (sql: string, params: unknown[] = []) => {
        queries.push(sql.trim());
        if (sql.includes('FROM fee_obligations')) {
          return {
            rowCount: 1,
            rows: [{ id: 'ob-1', applicant_id: 'cand-1', obligation_type: 'EXAM_FEE', reference_id: 'SSRB-2026', amount_paise: 50000, status: 'PENDING' }],
          };
        }
        if (sql.includes('FROM payment_attempts WHERE idempotency_key')) {
          return attemptCreated ? { rowCount: 1, rows: [{ ...storedAttempt }] } : { rowCount: 0, rows: [] };
        }
        if (sql.includes('INSERT INTO payment_attempts')) {
          attemptCreated = true;
          storedAttempt = {
            id: String(params[0]),
            obligation_id: String(params[1]),
            idempotency_key: String(params[2]),
            gateway_order_id: null,
            amount_paise: Number(params[3]),
            status: 'INITIATED',
          };
          return { rowCount: 1, rows: [{ ...storedAttempt }] };
        }
        return { rowCount: 1, rows: [] };
      },
      release: () => undefined,
    };

    const fakePool = {
      connect: async () => fakeClient,
      query: async (sql: string, params: unknown[] = []) => {
        queries.push(sql.trim());
        if (sql.includes('UPDATE payment_attempts')) {
          storedAttempt.gateway_order_id = String(params[1]);
          return { rowCount: 1, rows: [{ ...storedAttempt }] };
        }
        return { rowCount: 0, rows: [] };
      },
    };

    // Call 1: simulator order creation temporarily fails (503) -> attempt persists without gateway_order_id
    globalThis.fetch = vi.fn().mockResolvedValueOnce({ ok: false, status: 503 } as Response);
    const first = await initiatePaymentAttempt(
      fakePool as never,
      'http://simulators:4006',
      'cand-1',
      'ob-1',
      'idem-abc',
      'corr-1',
    );
    expect(first.deduplicated).toBe(false);
    expect(first.attempt.gateway_order_id).toBeNull();
    expect(queries.filter((q) => q.includes('INSERT INTO job_dispatches')).length).toBe(1);

    // Call 2: retry with identical idempotency key -> deduplicated=true, no duplicate insert, and backfills gateway_order_id
    globalThis.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({ orderId: 'ord_backfilled_1' }),
    } as unknown as Response);
    const second = await initiatePaymentAttempt(
      fakePool as never,
      'http://simulators:4006',
      'cand-1',
      'ob-1',
      'idem-abc',
      'corr-2',
    );
    expect(second.deduplicated).toBe(true);
    expect(second.attempt.id).toBe(first.attempt.id);
    expect(second.attempt.gateway_order_id).toBe('ord_backfilled_1');
    expect(queries.filter((q) => q.includes('INSERT INTO payment_attempts')).length).toBe(1);
    expect(queries.filter((q) => q.includes('INSERT INTO job_dispatches')).length).toBe(1);

    // Cross-obligation reuse of the same key is rejected cleanly
    await expect(
      initiatePaymentAttempt(fakePool as never, 'http://simulators:4006', 'cand-1', 'ob-other', 'idem-abc', 'corr-3'),
    ).rejects.toBeInstanceOf(DomainConflictError);
  });

  it('rejects initiating a new attempt for an already settled obligation', async () => {
    const fakePool = {
      connect: async () => ({
        query: async (sql: string) => {
          if (sql.includes('FROM fee_obligations')) {
            return {
              rowCount: 1,
              rows: [{ id: 'ob-paid', applicant_id: 'cand-1', obligation_type: 'EXAM_FEE', reference_id: 'SSRB-2026', amount_paise: 50000, status: 'PAID' }],
            };
          }
          if (sql.includes('FROM payment_attempts WHERE idempotency_key')) {
            return { rowCount: 0, rows: [] };
          }
          return { rowCount: 0, rows: [] };
        },
        release: () => undefined,
      }),
    };

    await expect(
      initiatePaymentAttempt(fakePool as never, 'http://simulators:4006', 'cand-1', 'ob-paid', 'fresh-key', 'corr-4'),
    ).rejects.toBeInstanceOf(DomainConflictError);
  });

  it('handles atomic webhook settlement, idempotent replay, and duplicate-capture auto-refund', async () => {
    const ob = {
      id: 'ob-1',
      applicant_id: 'cand-1',
      obligation_type: 'EXAM_FEE',
      reference_id: 'SSRB-2026',
      amount_paise: 50000,
      status: 'PENDING',
      settled_attempt_id: null as string | null,
    };
    const attempts = new Map<string, { id: string; obligation_id: string; gateway_txn_id: string | null; amount_paise: number; status: string }>([
      ['att-1', { id: 'att-1', obligation_id: 'ob-1', gateway_txn_id: null, amount_paise: 50000, status: 'INITIATED' }],
      ['att-2', { id: 'att-2', obligation_id: 'ob-1', gateway_txn_id: null, amount_paise: 50000, status: 'INITIATED' }],
    ]);
    let outboxCount = 0;

    const fakePool = {
      connect: async () => ({
        query: async (sql: string, params: unknown[] = []) => {
          if (sql.includes('FROM payment_attempts WHERE id = $1')) {
            const row = attempts.get(String(params[0]));
            return row ? { rowCount: 1, rows: [{ ...row }] } : { rowCount: 0, rows: [] };
          }
          if (sql.includes('FROM fee_obligations WHERE id = $1')) {
            return { rowCount: 1, rows: [{ ...ob }] };
          }
          if (sql.includes("SET status = 'LATE_CAPTURED_DUPLICATE'")) {
            const row = attempts.get(String(params[0]))!;
            row.status = 'LATE_CAPTURED_DUPLICATE';
            row.gateway_txn_id = row.gateway_txn_id ?? String(params[1]);
          } else if (sql.includes("SET status = 'CAPTURED'")) {
            const row = attempts.get(String(params[0]))!;
            row.status = 'CAPTURED';
            row.gateway_txn_id = row.gateway_txn_id ?? String(params[1]);
          } else if (sql.includes("SET status = 'PAID'")) {
            ob.status = 'PAID';
            ob.settled_attempt_id = String(params[1]);
          } else if (sql.includes('INSERT INTO outbox_events')) {
            outboxCount += 1;
          }
          return { rowCount: 1, rows: [] };
        },
        release: () => undefined,
      }),
    };

    const refundFetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ gatewayRefundId: 'rfnd_dup' }) });
    globalThis.fetch = refundFetch as unknown as typeof fetch;

    const settled = await processPaymentWebhook(
      fakePool as never,
      'http://simulators:4006',
      { attemptId: 'att-1', gatewayTxnId: 'txn-1', status: 'CAPTURED' },
      'corr-w1',
    );
    expect(settled.outcome).toBe('SETTLED');
    expect(ob.status).toBe('PAID');
    expect(outboxCount).toBe(1);

    // Duplicate callback for same attempt is idempotent
    const replay = await processPaymentWebhook(
      fakePool as never,
      'http://simulators:4006',
      { attemptId: 'att-1', gatewayTxnId: 'txn-1', status: 'CAPTURED' },
      'corr-w2',
    );
    expect(replay.outcome).toBe('ALREADY_CAPTURED_IDEMPOTENT');
    expect(outboxCount).toBe(1);
    expect(refundFetch).not.toHaveBeenCalled();

    // Delayed capture on a different attempt for already-PAID obligation triggers auto-refund
    const dupCapture = await processPaymentWebhook(
      fakePool as never,
      'http://simulators:4006',
      { attemptId: 'att-2', gatewayTxnId: 'txn-2', status: 'CAPTURED' },
      'corr-w3',
    );
    expect(dupCapture.outcome).toBe('DUPLICATE_REFUNDED');
    expect(dupCapture.attemptStatus).toBe('LATE_CAPTURED_DUPLICATE');
    expect(ob.status).toBe('PAID');
    expect(refundFetch).toHaveBeenCalledTimes(1);
    expect(refundFetch.mock.calls[0][0]).toBe('http://simulators:4006/sim/payment/refunds');
  });
});

describe('API Gateway Auth Anti-Spoofing & Strict CORS Allowlist', () => {
  it('strips forged x-auth-* headers and injects verified claims only from valid JWT tokens', () => {
    const secret = 'gateway-unit-test-secret-key-32-chars';
    const middleware = createAttachAuthMiddleware(secret);

    const spoofedReq = {
      headers: {
        'x-auth-user-id': 'spoofed-admin',
        'x-auth-role': 'ADMIN',
        'x-auth-email': 'evil@example.com',
        'x-auth-name': 'Spoofer',
        'x-auth-department-id': 'DEPT_REVENUE',
      } as Record<string, string | undefined>,
      header: (name: string) => spoofedReq.headers[name.toLowerCase()],
    };

    middleware(spoofedReq as never, {} as never, () => undefined);
    expect(spoofedReq.headers['x-auth-user-id']).toBeUndefined();
    expect(spoofedReq.headers['x-auth-role']).toBeUndefined();
    expect(spoofedReq.headers['x-auth-department-id']).toBeUndefined();

    const token = signAuthJwt(
      {
        sub: 'dept-user-9',
        role: 'DEPARTMENT',
        email: 'dept@parikshahub.local',
        fullName: 'Dept Officer',
        departmentId: 'DEPT_HOME',
      },
      secret,
    );

    const authedReq = {
      headers: {
        authorization: `Bearer ${token}`,
        'x-auth-role': 'ADMIN',
      } as Record<string, string | undefined>,
      header: (name: string) => authedReq.headers[name.toLowerCase()],
    };

    middleware(authedReq as never, {} as never, () => undefined);
    expect(authedReq.headers['x-auth-user-id']).toBe('dept-user-9');
    expect(authedReq.headers['x-auth-role']).toBe('DEPARTMENT');
    expect(authedReq.headers['x-auth-department-id']).toBe('DEPT_HOME');
  });

  it('validates allowed CORS origins without using wildcard access', () => {
    const origins = buildAllowedOrigins({
      appUrl: 'http://localhost:5173',
      webPort: '5173',
      nodeEnv: 'development',
    });
    const validator = createCorsOriginValidator(origins);

    const results: Array<{ origin: string | undefined; allowed: boolean | undefined }> = [];
    for (const origin of [undefined, 'http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:3000', 'https://evil.example.com']) {
      validator(origin, (_err, allow) => results.push({ origin, allowed: allow }));
    }

    expect(results).toEqual([
      { origin: undefined, allowed: true },
      { origin: 'http://localhost:5173', allowed: true },
      { origin: 'http://127.0.0.1:5173', allowed: true },
      { origin: 'http://localhost:3000', allowed: true },
      { origin: 'https://evil.example.com', allowed: false },
    ]);
  });
});
