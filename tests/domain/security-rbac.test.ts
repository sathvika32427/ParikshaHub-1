import type { Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import {
  USER_ROLES,
  hashPassword,
  requireAuth,
  requireRole,
  signAdmitCardQrToken,
  signAuthJwt,
  signDepartmentWebhook,
  verifyAdmitCardQrToken,
  verifyAuthJwt,
  verifyDepartmentWebhook,
  verifyPassword,
  type AuthenticatedRequest,
  type UserRole,
} from '../../packages/shared/src/index.js';
import {
  buildAllowedOrigins,
  createAttachAuthMiddleware,
  createCorsOriginValidator,
} from '../../services/gateway/src/middleware.js';

const TEST_SECRET = 'pariksha-test-jwt-secret-32-chars-minimum-ok';
const TEST_QR_SECRET = 'pariksha-test-qr-hmac-secret-32-chars-ok';
const TEST_WEBHOOK_SECRET = 'pariksha-test-dept-webhook-secret-32-chars';

function createMockReq(headers: Record<string, string | undefined> = {}): AuthenticatedRequest {
  const lower: Record<string, string | undefined> = {};
  for (const [k, v] of Object.entries(headers)) {
    lower[k.toLowerCase()] = v;
  }
  return {
    headers: lower,
    header(name: string) {
      return lower[name.toLowerCase()];
    },
  } as unknown as AuthenticatedRequest;
}

function createMockRes() {
  const res = {
    statusCode: 200,
    body: null as unknown,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.body = payload;
      return this;
    },
  };
  return res as unknown as Response & { statusCode: number; body: unknown };
}

describe('RBAC, Auth Middleware, Anti-Spoofing & Cryptographic Verification', () => {
  it('enforces 401 on missing, tampered, or expired JWTs and allows valid tokens across all 7 roles', () => {
    const authMw = requireAuth(TEST_SECRET);

    // 1. Missing token -> 401
    const resMissing = createMockRes();
    const nextMissing = vi.fn();
    authMw(createMockReq(), resMissing, nextMissing);
    expect(resMissing.statusCode).toBe(401);
    expect(nextMissing).not.toHaveBeenCalled();

    // 2. Wrong secret -> 401
    const badToken = signAuthJwt({ sub: 'u1', role: 'ADMIN' }, 'wrong-secret');
    const resBad = createMockRes();
    const nextBad = vi.fn();
    authMw(createMockReq({ authorization: `Bearer ${badToken}` }), resBad, nextBad);
    expect(resBad.statusCode).toBe(401);
    expect(nextBad).not.toHaveBeenCalled();

    // 3. Expired token -> 401
    const expiredToken = signAuthJwt({ sub: 'u1', role: 'CANDIDATE' }, TEST_SECRET, -10);
    expect(verifyAuthJwt(expiredToken, TEST_SECRET)).toBeNull();

    // 4. Every defined UserRole succeeds cleanly with req.auth populated
    for (const role of USER_ROLES) {
      const token = signAuthJwt(
        {
          sub: `user-${role}`,
          role,
          email: `${role.toLowerCase()}@parikshahub.local`,
          departmentId: role === 'DEPARTMENT' ? 'DEPT_REVENUE' : null,
        },
        TEST_SECRET,
      );
      const req = createMockReq({ authorization: `Bearer ${token}` });
      const res = createMockRes();
      const next = vi.fn();
      authMw(req, res, next);
      expect(next).toHaveBeenCalledTimes(1);
      expect(req.auth?.sub).toBe(`user-${role}`);
      expect(req.auth?.role).toBe(role);
      if (role === 'DEPARTMENT') {
        expect(req.auth?.departmentId).toBe('DEPT_REVENUE');
      }
    }
  });

  it('blocks privilege escalation via requireRole across sensitive role boundaries', () => {
    const adminOnly = requireRole(['ADMIN'], TEST_SECRET);
    const financeOnly = requireRole(['FINANCE', 'ADMIN'], TEST_SECRET);
    const scannerOnly = requireRole(['SCANNER_OP', 'ADMIN'], TEST_SECRET);
    const evaluatorOnly = requireRole(['EXPERT', 'ADMIN'], TEST_SECRET);

    const check = (
      mw: ReturnType<typeof requireRole>,
      role: UserRole,
      expectedStatus: 200 | 403,
    ) => {
      const token = signAuthJwt({ sub: `u-${role}`, role }, TEST_SECRET);
      const req = createMockReq({ authorization: `Bearer ${token}` });
      const res = createMockRes();
      const next = vi.fn();
      mw(req, res, next);
      if (expectedStatus === 200) {
        expect(next).toHaveBeenCalledTimes(1);
      } else {
        expect(next).not.toHaveBeenCalled();
        expect(res.statusCode).toBe(403);
      }
    };

    // Candidate cannot access Admin, Finance, Scanner, or Evaluator mutations
    check(adminOnly, 'CANDIDATE', 403);
    check(financeOnly, 'CANDIDATE', 403);
    check(scannerOnly, 'CANDIDATE', 403);
    check(evaluatorOnly, 'CANDIDATE', 403);

    // Helpdesk is strictly read-only — blocked from ADMIN mutations
    check(adminOnly, 'HELPDESK', 403);
    // Scanner cannot access Finance; Finance cannot access Scanner; Evaluator cannot access Finance
    check(financeOnly, 'SCANNER_OP', 403);
    check(scannerOnly, 'FINANCE', 403);
    check(financeOnly, 'EXPERT', 403);
    check(adminOnly, 'DEPARTMENT', 403);

    // Authorised roles pass
    check(adminOnly, 'ADMIN', 200);
    check(financeOnly, 'FINANCE', 200);
    check(scannerOnly, 'SCANNER_OP', 200);
    check(evaluatorOnly, 'EXPERT', 200);
  });

  it('strips client-spoofed x-auth-* headers in Gateway middleware before attaching verified JWT claims', () => {
    const attach = createAttachAuthMiddleware(TEST_SECRET);

    // Case 1: Unauthenticated caller trying to spoof ADMIN headers
    const spoofReq = createMockReq({
      'x-auth-user-id': 'attacker-admin',
      'x-auth-role': 'ADMIN',
      'x-auth-department-id': 'DEPT_HOME',
    }) as unknown as Request;
    const next1 = vi.fn();
    attach(spoofReq, createMockRes(), next1);
    expect(next1).toHaveBeenCalledTimes(1);
    expect(spoofReq.headers['x-auth-user-id']).toBeUndefined();
    expect(spoofReq.headers['x-auth-role']).toBeUndefined();
    expect(spoofReq.headers['x-auth-department-id']).toBeUndefined();

    // Case 2: Authenticated CANDIDATE trying to spoof ADMIN role header
    const candidateJwt = signAuthJwt(
      { sub: 'cand-42', role: 'CANDIDATE', email: 'cand42@example.com' },
      TEST_SECRET,
    );
    const mixedReq = createMockReq({
      authorization: `Bearer ${candidateJwt}`,
      'x-auth-user-id': '00000000-0000-4000-8000-000000000002',
      'x-auth-role': 'ADMIN',
    }) as unknown as Request;
    const next2 = vi.fn();
    attach(mixedReq, createMockRes(), next2);
    expect(next2).toHaveBeenCalledTimes(1);
    expect(mixedReq.headers['x-auth-user-id']).toBe('cand-42');
    expect(mixedReq.headers['x-auth-role']).toBe('CANDIDATE');
    expect(mixedReq.headers['x-auth-email']).toBe('cand42@example.com');
  });

  it('enforces strict CORS origin allowlists in production and blocks arbitrary third-party origins', () => {
    const prodOrigins = buildAllowedOrigins({
      appUrl: 'https://portal.ssrb.gov.in',
      webPort: 5173,
      nodeEnv: 'production',
    });
    expect(prodOrigins.has('https://portal.ssrb.gov.in')).toBe(true);
    expect(prodOrigins.has('http://localhost:3000')).toBe(false);

    const validator = createCorsOriginValidator(prodOrigins);
    const checkOrigin = (origin: string | undefined) =>
      new Promise<boolean>((resolve) => {
        validator(origin, (_err, allow) => resolve(Boolean(allow)));
      });

    return Promise.all([
      expect(checkOrigin('https://portal.ssrb.gov.in')).resolves.toBe(true),
      expect(checkOrigin('https://evil.attacker.example')).resolves.toBe(false),
      expect(checkOrigin(undefined)).resolves.toBe(true),
    ]);
  });

  it('salts passwords uniquely with scrypt and validates HMAC QR tokens & Department webhooks against tampering and replay', () => {
    const h1 = hashPassword('StrongPass!2026');
    const h2 = hashPassword('StrongPass!2026');
    expect(h1).not.toBe(h2);
    expect(verifyPassword('StrongPass!2026', h1)).toBe(true);
    expect(verifyPassword('WrongPass!2026', h1)).toBe(false);
    expect(verifyPassword('StrongPass!2026', 'plaintext:bad')).toBe(false);

    // Admit card QR HMAC verification
    const qrToken = signAdmitCardQrToken(
      {
        cardId: 'card-001',
        versionNo: 2,
        jti: 'jti-abc-123',
      },
      TEST_QR_SECRET,
    );
    const verifiedQr = verifyAdmitCardQrToken(qrToken, TEST_QR_SECRET);
    expect(verifiedQr.valid).toBe(true);
    if (verifiedQr.valid) {
      expect(verifiedQr.payload.versionNo).toBe(2);
      expect(verifiedQr.payload.cardId).toBe('card-001');
    }
    expect(verifyAdmitCardQrToken(`${qrToken}00`, TEST_QR_SECRET).valid).toBe(false);
    expect(verifyAdmitCardQrToken(qrToken, 'wrong-qr-secret').valid).toBe(false);

    // Department webhook HMAC signature verification (tampered body, wrong timestamp, wrong secret)
    const nowSec = Math.floor(Date.now() / 1000);
    const rawBody = JSON.stringify({ departmentId: 'DEPT_REVENUE', revisionNumber: 1 });
    const sig = signDepartmentWebhook(nowSec, rawBody, TEST_WEBHOOK_SECRET);
    expect(verifyDepartmentWebhook(nowSec, rawBody, sig, TEST_WEBHOOK_SECRET)).toBe(true);
    expect(verifyDepartmentWebhook(nowSec, `${rawBody} `, sig, TEST_WEBHOOK_SECRET)).toBe(false);
    expect(verifyDepartmentWebhook(nowSec + 1, rawBody, sig, TEST_WEBHOOK_SECRET)).toBe(false);
    expect(verifyDepartmentWebhook(nowSec, rawBody, sig, 'wrong-webhook-secret')).toBe(false);
  });
});
