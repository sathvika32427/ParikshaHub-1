import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { verifyPassword } from '../../packages/shared/src/index.js';
import { buildAllowedOrigins, createCorsOriginValidator } from '../../services/gateway/src/middleware.js';
import {
  hashScryptPassword,
  parseProvisionArgs,
  validateProvisionInput,
} from '../../scripts/provision-user.mjs';

const ROOT = path.resolve(__dirname, '..', '..');

function readRepoFile(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

describe('Production Deployment Reliability, CORS Lockdown & Safe Provisioning', () => {
  it('locks production CORS strictly to APP_URL origins and rejects localhost dev origins', async () => {
    const prodOrigins = buildAllowedOrigins({
      appUrl: 'https://portal.ssrb.gov.in/',
      webPort: 5173,
      nodeEnv: 'production',
    });

    expect(prodOrigins.has('https://portal.ssrb.gov.in')).toBe(true);
    expect(prodOrigins.has('http://localhost:5173')).toBe(false);
    expect(prodOrigins.has('http://127.0.0.1:5173')).toBe(false);
    expect(prodOrigins.has('http://localhost:3000')).toBe(false);

    const validator = createCorsOriginValidator(prodOrigins);
    const check = (origin: string | undefined) =>
      new Promise<boolean>((resolve) => validator(origin, (_err, ok) => resolve(Boolean(ok))));

    expect(await check('https://portal.ssrb.gov.in')).toBe(true);
    expect(await check('http://localhost:5173')).toBe(false);
    expect(await check('https://evil.example')).toBe(false);
  });

  it('configures docker-compose.prod.yml with NODE_ENV=production, restart policies, worker healthchecks, and built Web UI', () => {
    const prodCompose = readRepoFile('docker-compose.prod.yml');
    const expectedServices = [
      'postgres',
      'redis',
      'minio',
      'migrate',
      'app-payment-api',
      'app-payment-worker',
      'alloc-admit-api',
      'alloc-admit-worker',
      'scan-score-api',
      'scan-score-worker',
      'results-api',
      'results-worker',
      'notification-api',
      'notification-worker',
      'simulators',
      'gateway',
      'web',
    ];
    for (const svc of expectedServices) {
      expect(prodCompose).toMatch(new RegExp(`^\\s{2}${svc}:`, 'm'));
    }

    expect(prodCompose).toContain('NODE_ENV: production');
    expect(prodCompose).toContain('restart: unless-stopped');
    expect(prodCompose).toContain('healthcheck: *worker-healthcheck');
    expect(prodCompose).toContain('npm run build && npx vite preview');
    expect(prodCompose).toContain('DISABLE_HMR: "true"');
  });

  it('disables demo-login and simulator fault mutations in production mode', () => {
    const appPaymentApi = readRepoFile('services/app-payment/src/index.ts');
    const simulatorsApi = readRepoFile('services/simulators/src/index.ts');

    expect(appPaymentApi).toContain("if (process.env.NODE_ENV === 'production')");
    expect(appPaymentApi).toContain("res.status(403).json({ error: 'Demo login is disabled in production' })");
    expect(simulatorsApi).toContain("if (process.env.NODE_ENV === 'production')");
    expect(simulatorsApi).toContain(
      "res.status(403).json({ error: 'Simulator fault injection is disabled in production mode' })",
    );
  });

  it('provisions staff accounts safely via scripts/provision-user.mjs without accepting --password CLI flags', () => {
    // Rejects plaintext --password CLI flag to prevent shell history leaks
    expect(() =>
      parseProvisionArgs(['--email', 'admin@ssrb.gov.in', '--password', 'LeakInHistory!']),
    ).toThrow(/Refusing --password/);

    // Enforces >= 12 char password in production and requires --department for DEPARTMENT role
    expect(() =>
      validateProvisionInput(
        { email: 'admin@ssrb.gov.in', role: 'ADMIN', name: 'Admin', phone: '9848011002' },
        'short123',
        'production',
      ),
    ).toThrow(/at least 12 characters/);

    expect(() =>
      validateProvisionInput(
        { email: 'dept@ssrb.gov.in', role: 'DEPARTMENT', name: 'Dept Officer', phone: '9848011006' },
        'StrongProdPass!2026',
        'production',
      ),
    ).toThrow(/--department/);

    const validated = validateProvisionInput(
      {
        email: 'Admin@SSRB.gov.in',
        role: 'ADMIN',
        name: 'Exam Controller',
        phone: '9848011002',
      },
      'StrongProdPass!2026',
      'production',
    );
    expect(validated.email).toBe('admin@ssrb.gov.in');
    expect(validated.role).toBe('ADMIN');

    // Hash produced by provision-user.mjs is directly verifiable by shared verifyPassword()
    const hash = hashScryptPassword('StrongProdPass!2026');
    expect(verifyPassword('StrongProdPass!2026', hash)).toBe(true);
    expect(verifyPassword('WrongPassword!2026', hash)).toBe(false);
  });

  it('verifies every route referenced in docs/walkthrough-script.md exists in src/App.tsx', () => {
    const walkthrough = readRepoFile('docs/walkthrough-script.md');
    const appTsx = readRepoFile('src/App.tsx');

    const referencedRoutes = [
      '/',
      '/login',
      '/verify-qr',
      '/admin/system-health',
      '/candidate/apply',
      '/candidate/payments',
      '/candidate/admit-card',
      '/candidate/objections',
      '/candidate/results',
      '/admin/centres',
      '/admin/allocations',
      '/admin/results',
      '/admin/clock-faults',
      '/scanner',
      '/evaluator',
      '/finance',
      '/department',
    ];

    for (const route of referencedRoutes) {
      expect(walkthrough).toContain(`\`${route}\``);
      expect(appTsx).toContain(`path="${route}"`);
    }
  });
});
