import type { NextFunction, Request, Response } from 'express';
import { verifyAuthJwt } from '../../../packages/shared/src/index.js';

export function buildAllowedOrigins(params: {
  appUrl?: string;
  webPort?: string | number;
  nodeEnv?: string;
}): Set<string> {
  const port = params.webPort || 5173;
  const configuredOrigins = (params.appUrl ?? '')
    .split(',')
    .map((v) => v.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  if (params.nodeEnv === 'production') {
    if (configuredOrigins.length > 0) {
      return new Set(configuredOrigins);
    }
    return new Set([`http://localhost:${port}`, `http://127.0.0.1:${port}`]);
  }

  return new Set([
    ...configuredOrigins,
    `http://localhost:${port}`,
    `http://127.0.0.1:${port}`,
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ]);
}

export function createCorsOriginValidator(allowedOrigins: Set<string>) {
  return (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void): void => {
    // Non-browser clients (health probes, webhooks, CLI runners) send no Origin header
    if (!origin) {
      callback(null, true);
      return;
    }
    callback(null, allowedOrigins.has(origin));
  };
}

export function createAttachAuthMiddleware(jwtSecret: string) {
  return function attachAuthIfPresent(req: Request, _res: Response, next: NextFunction): void {
    // Always strip client-spoofed identity headers before JWT verification
    delete req.headers['x-auth-user-id'];
    delete req.headers['x-auth-role'];
    delete req.headers['x-auth-email'];
    delete req.headers['x-auth-name'];
    delete req.headers['x-auth-department-id'];

    const rawAuth = typeof req.header === 'function' ? req.header('authorization') : req.headers.authorization;
    const header = Array.isArray(rawAuth) ? rawAuth[0] : rawAuth;
    if (typeof header === 'string' && header.startsWith('Bearer ')) {
      const decoded = verifyAuthJwt(header.slice(7).trim(), jwtSecret);
      if (decoded) {
        req.headers['x-auth-user-id'] = decoded.sub;
        req.headers['x-auth-role'] = decoded.role;
        if (decoded.email) req.headers['x-auth-email'] = decoded.email;
        if (decoded.fullName) req.headers['x-auth-name'] = decoded.fullName;
        if (decoded.departmentId) req.headers['x-auth-department-id'] = decoded.departmentId;
      }
    }
    next();
  };
}
