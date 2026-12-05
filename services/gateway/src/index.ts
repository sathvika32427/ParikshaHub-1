import express, { type Request, type Response } from 'express';
import cors from 'cors';
import {
  CORRELATION_HEADER,
  correlationMiddleware,
  createLogger,
  validateServiceEnv,
  type AuthClaims,
} from '../../../packages/shared/src/index.js';
import {
  buildAllowedOrigins,
  createAttachAuthMiddleware,
  createCorsOriginValidator,
} from './middleware.js';

const env = validateServiceEnv({
  serviceName: 'gateway',
  portVar: 'GATEWAY_PORT',
  requireJwtSecret: true,
});

const PORT = env.port!;
const JWT_SECRET = env.jwtSecret!;
const logger = createLogger('gateway');

function resolveUpstream(urlVar: string, portVar: string): string {
  const explicitUrl = process.env[urlVar]?.trim();
  if (explicitUrl) return explicitUrl;
  const port = process.env[portVar]?.trim();
  if (port) return `http://localhost:${port}`;
  throw new Error(`[gateway] Missing upstream configuration: ${urlVar} or ${portVar}`);
}

const upstreams = {
  appPayment: resolveUpstream('APP_PAYMENT_URL', 'APP_PAYMENT_PORT'),
  allocAdmit: resolveUpstream('ALLOC_ADMIT_URL', 'ALLOC_ADMIT_PORT'),
  scanScore: resolveUpstream('SCAN_SCORE_URL', 'SCAN_SCORE_PORT'),
  results: resolveUpstream('RESULTS_URL', 'RESULTS_PORT'),
  notification: resolveUpstream('NOTIFICATION_URL', 'NOTIFICATION_PORT'),
  simulators: resolveUpstream('SIMULATORS_URL', 'SIMULATORS_PORT'),
};

const ROUTES: Array<{ prefix: string; target: string }> = [
  { prefix: '/api/auth', target: upstreams.appPayment },
  { prefix: '/api/applications', target: upstreams.appPayment },
  { prefix: '/api/payments', target: upstreams.appPayment },
  { prefix: '/api/admin/clock', target: upstreams.appPayment },
  { prefix: '/api/allocations', target: upstreams.allocAdmit },
  { prefix: '/api/admin/allocations', target: upstreams.allocAdmit },
  { prefix: '/api/admin/centres', target: upstreams.allocAdmit },
  { prefix: '/api/admin/admit-cards', target: upstreams.allocAdmit },
  { prefix: '/api/admit-cards', target: upstreams.allocAdmit },
  { prefix: '/api/scan', target: upstreams.scanScore },
  { prefix: '/api/attendance', target: upstreams.scanScore },
  { prefix: '/api/expert', target: upstreams.scanScore },
  { prefix: '/api/objections', target: upstreams.scanScore },
  { prefix: '/api/scoring', target: upstreams.scanScore },
  { prefix: '/api/results', target: upstreams.results },
  { prefix: '/api/admin/results', target: upstreams.results },
  { prefix: '/api/departments', target: upstreams.results },
  { prefix: '/api/notifications', target: upstreams.notification },
  { prefix: '/api/admin/notifications', target: upstreams.notification },
  { prefix: '/sim', target: upstreams.simulators },
];

export type { AuthClaims };

export const attachAuthIfPresent = createAttachAuthMiddleware(JWT_SECRET);

const app = express();
const allowedOrigins = buildAllowedOrigins({
  appUrl: process.env.APP_URL,
  webPort: process.env.WEB_PORT || 5173,
  nodeEnv: process.env.NODE_ENV,
});
app.use(cors({ origin: createCorsOriginValidator(allowedOrigins), credentials: false }));
app.use((_req, res, next) => {
  res.setHeader('x-content-type-options', 'nosniff');
  res.setHeader('referrer-policy', 'strict-origin-when-cross-origin');
  next();
});
app.use(express.json({ limit: '25mb' }));
app.use(correlationMiddleware('gateway'));
app.use(attachAuthIfPresent);

app.get('/health/live', (_req, res) => {
  res.json({ status: 'alive', service: 'gateway', ts: new Date().toISOString() });
});

app.get('/health/ready', async (_req, res) => {
  const entries = Object.entries(upstreams);
  const checks: Record<string, { ok: boolean; status?: number }> = {};
  let allOk = true;

  await Promise.all(
    entries.map(async ([name, url]) => {
      try {
        const resp = await fetch(`${url}/health/live`, { signal: AbortSignal.timeout(2000) });
        checks[name] = { ok: resp.ok, status: resp.status };
        if (!resp.ok) allOk = false;
      } catch {
        checks[name] = { ok: false };
        allOk = false;
      }
    }),
  );

  res.status(allOk ? 200 : 503).json({
    ok: allOk,
    status: allOk ? 'ready' : 'degraded',
    service: 'gateway',
    upstreams: checks,
  });
});

app.use(async (req: Request, res: Response) => {
  const match = ROUTES.find((r) => req.path.startsWith(r.prefix));
  if (!match) {
    res.status(404).json({ error: 'Route not mapped in API Gateway', path: req.path });
    return;
  }

  const targetUrl = `${match.target}${req.originalUrl}`;

  try {
    const forwardHeaders: Record<string, string> = {
      [CORRELATION_HEADER]: req.correlationId,
      'content-type': req.header('content-type') || 'application/json',
    };
    if (req.headers['x-auth-user-id']) {
      forwardHeaders['x-auth-user-id'] = String(req.headers['x-auth-user-id']);
    }
    if (req.headers['x-auth-role']) {
      forwardHeaders['x-auth-role'] = String(req.headers['x-auth-role']);
    }
    if (req.headers['x-auth-email']) {
      forwardHeaders['x-auth-email'] = String(req.headers['x-auth-email']);
    }
    if (req.headers['x-auth-name']) {
      forwardHeaders['x-auth-name'] = String(req.headers['x-auth-name']);
    }
    if (req.headers['x-auth-department-id']) {
      forwardHeaders['x-auth-department-id'] = String(req.headers['x-auth-department-id']);
    }
    for (const passthroughHeader of [
      'idempotency-key',
      'x-pariksha-timestamp',
      'x-pariksha-signature',
      'x-pariksha-idempotency-key',
    ]) {
      const val = req.header(passthroughHeader);
      if (val) forwardHeaders[passthroughHeader] = val;
    }

    const upstream = await fetch(targetUrl, {
      method: req.method,
      headers: forwardHeaders,
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : JSON.stringify(req.body ?? {}),
    });

    const buf = Buffer.from(await upstream.arrayBuffer());
    res.status(upstream.status);
    const ct = upstream.headers.get('content-type');
    if (ct) res.setHeader('content-type', ct);
    const cd = upstream.headers.get('content-disposition');
    if (cd) res.setHeader('content-disposition', cd);
    res.setHeader(CORRELATION_HEADER, req.correlationId);
    res.send(buf);
  } catch (err) {
    logger.error('Upstream proxy error', {
      targetUrl,
      correlationId: req.correlationId,
      error: err instanceof Error ? err.message : String(err),
    });
    res.status(502).json({ error: 'Bad Gateway', upstream: match.target });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  logger.info(`API Gateway listening on port ${PORT}`);
});
