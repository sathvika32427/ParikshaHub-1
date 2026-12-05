import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export const USER_ROLES = [
  'CANDIDATE',
  'ADMIN',
  'EXPERT',
  'SCANNER_OP',
  'FINANCE',
  'DEPARTMENT',
  'HELPDESK',
] as const;

export type UserRole = (typeof USER_ROLES)[number];

export interface AuthClaims {
  sub: string;
  role: UserRole;
  email?: string;
  fullName?: string;
  departmentId?: string | null;
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') {
    return false;
  }
  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const derived = scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) return false;
    return timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function signAuthJwt(claims: AuthClaims, secret: string, expiresInSeconds = 86_400): string {
  return jwt.sign(claims, secret, { expiresIn: expiresInSeconds });
}

export function verifyAuthJwt(token: string, secret: string): AuthClaims | null {
  try {
    const decoded = jwt.verify(token, secret) as AuthClaims;
    if (!decoded?.sub || !USER_ROLES.includes(decoded.role)) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export interface AuthenticatedRequest extends Request {
  auth?: AuthClaims;
}

export function extractAuthFromRequest(req: Request, jwtSecret?: string): AuthClaims | null {
  const gatewayUserId = req.header('x-auth-user-id')?.trim();
  const gatewayRole = req.header('x-auth-role')?.trim() as UserRole | undefined;
  if (gatewayUserId && gatewayRole && USER_ROLES.includes(gatewayRole)) {
    return {
      sub: gatewayUserId,
      role: gatewayRole,
      email: req.header('x-auth-email')?.trim() || undefined,
      fullName: req.header('x-auth-name')?.trim() || undefined,
      departmentId: req.header('x-auth-department-id')?.trim() || null,
    };
  }

  if (jwtSecret) {
    const authHeader = req.header('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      return verifyAuthJwt(authHeader.slice(7).trim(), jwtSecret);
    }
  }
  return null;
}

export function requireAuth(jwtSecret?: string) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    const claims = extractAuthFromRequest(req, jwtSecret);
    if (!claims) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }
    req.auth = claims;
    next();
  };
}

export function requireRole(roles: UserRole[], jwtSecret?: string) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    const claims = req.auth ?? extractAuthFromRequest(req, jwtSecret);
    if (!claims) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }
    if (!roles.includes(claims.role)) {
      res.status(403).json({ error: `Forbidden: requires role ${roles.join(' or ')}` });
      return;
    }
    req.auth = claims;
    next();
  };
}
