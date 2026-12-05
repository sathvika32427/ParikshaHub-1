import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { EnvValidationError, validateServiceEnv } from '../../packages/shared/src/index.js';

const ROOT = path.resolve(__dirname, '..', '..');

function readRepoFile(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

const SERVICE_MATRIX = [
  {
    dir: 'app-payment',
    schema: 'app_payment_schema',
    role: 'svc_app_payment',
    passwordVar: 'SVC_APP_PAYMENT_PASSWORD',
    dbUrlVar: 'DATABASE_URL_APP_PAYMENT',
    migrateUrlVar: 'MIGRATE_URL_APP_PAYMENT',
    portVar: 'APP_PAYMENT_PORT',
    defaultPort: '4001',
  },
  {
    dir: 'alloc-admit',
    schema: 'alloc_admit_schema',
    role: 'svc_alloc_admit',
    passwordVar: 'SVC_ALLOC_ADMIT_PASSWORD',
    dbUrlVar: 'DATABASE_URL_ALLOC_ADMIT',
    migrateUrlVar: 'MIGRATE_URL_ALLOC_ADMIT',
    portVar: 'ALLOC_ADMIT_PORT',
    defaultPort: '4002',
  },
  {
    dir: 'scan-score',
    schema: 'scan_score_schema',
    role: 'svc_scan_score',
    passwordVar: 'SVC_SCAN_SCORE_PASSWORD',
    dbUrlVar: 'DATABASE_URL_SCAN_SCORE',
    migrateUrlVar: 'MIGRATE_URL_SCAN_SCORE',
    portVar: 'SCAN_SCORE_PORT',
    defaultPort: '4003',
  },
  {
    dir: 'results',
    schema: 'results_schema',
    role: 'svc_results',
    passwordVar: 'SVC_RESULTS_PASSWORD',
    dbUrlVar: 'DATABASE_URL_RESULTS',
    migrateUrlVar: 'MIGRATE_URL_RESULTS',
    portVar: 'RESULTS_PORT',
    defaultPort: '4004',
  },
  {
    dir: 'notification',
    schema: 'notification_schema',
    role: 'svc_notification',
    passwordVar: 'SVC_NOTIFICATION_PASSWORD',
    dbUrlVar: 'DATABASE_URL_NOTIFICATION',
    migrateUrlVar: 'MIGRATE_URL_NOTIFICATION',
    portVar: 'NOTIFICATION_PORT',
    defaultPort: '4005',
  },
] as const;

describe('Phase 1 Configuration, Role Isolation & Docker Compose Consistency', () => {
  it('aligns Docker Compose infrastructure hostnames (postgres, redis, minio) and MinIO init', () => {
    const compose = readRepoFile('docker-compose.yml');
    const minioInit = readRepoFile('infra/minio/init-buckets.sh');

    expect(compose).toMatch(/^\s{2}postgres:\s*$/m);
    expect(compose).toMatch(/^\s{2}redis:\s*$/m);
    expect(compose).toMatch(/^\s{2}minio:\s*$/m);
    expect(compose).toMatch(/^\s{2}minio-init:\s*$/m);

    expect(compose).toContain('REDIS_URL: redis://redis:6379');
    expect(compose).toContain('MINIO_ENDPOINT: http://minio:9000');
    expect(compose).toContain('--appendonly", "yes", "--maxmemory-policy", "noeviction"');
    expect(compose).toContain('test: ["CMD", "mc", "ready", "local"]');
    expect(compose).not.toContain('http://localhost:9000/minio/health/live');

    expect(minioInit).toContain('mc mb --ignore-existing "local/${bucket}"');
    expect(minioInit).toContain('mc anonymous set none "local/${bucket}"');

    const gitattributes = readRepoFile('.gitattributes');
    expect(gitattributes).toContain('*.sh text eol=lf');
    expect(gitattributes).toContain('*.sql text eol=lf');
  });

  it('aligns all 5 PostgreSQL service roles, passwords, schemas, DATABASE_URL_*, and MIGRATE_URL_* across Compose, SQL, and Prisma', () => {
    const compose = readRepoFile('docker-compose.yml');
    const initSchemas = readRepoFile('infra/postgres/init-schemas.sh');
    const grantSql = readRepoFile('infra/postgres/grant-service-roles.sql');
    const migrateScript = readRepoFile('scripts/migrate-and-grant.mjs');
    const prismaAllScript = readRepoFile('scripts/prisma-all.mjs');

    // Ensure init-schemas.sh has valid POSIX shell syntax and does NOT put :'pw_*' inside DO $$ blocks
    const shBin =
      process.platform === 'win32' && fs.existsSync('C:\\Program Files\\Git\\bin\\sh.exe')
        ? '"C:\\Program Files\\Git\\bin\\sh.exe"'
        : 'sh';
    execSync(`${shBin} -n "${path.join(ROOT, 'infra/postgres/init-schemas.sh')}"`);
    expect(initSchemas).not.toMatch(/DO\s+\$\$/i);
    expect(initSchemas).toContain('\\gexec');

    for (const svc of SERVICE_MATRIX) {
      // 1. postgres service initializes role & password var
      expect(compose).toContain(`${svc.passwordVar}: \${${svc.passwordVar}:?`);

      // 2. migrate service uses MIGRATE_URL_* pointing to @postgres:5432 and ?schema=<schema>
      expect(compose).toContain(
        `${svc.migrateUrlVar}: postgresql://\${POSTGRES_USER:?\${POSTGRES_USER`
          .replace('${POSTGRES_USER:?${POSTGRES_USER', '${POSTGRES_USER:?POSTGRES_USER must be set in .env}:${POSTGRES_PASSWORD:?POSTGRES_PASSWORD must be set in .env}@postgres:5432/${POSTGRES_DB:-parikshahub}?schema=' + svc.schema),
      );

      // 3. runtime API and worker containers use svc_* role + SVC_*_PASSWORD + @postgres:5432 + ?schema=<schema>
      const expectedRuntimeDsn = `${svc.dbUrlVar}: postgresql://${svc.role}:\${${svc.passwordVar}:?${svc.passwordVar} must be set in .env}@postgres:5432/\${POSTGRES_DB:-parikshahub}?schema=${svc.schema}`;
      const occurrences = compose.split(expectedRuntimeDsn).length - 1;
      expect(occurrences).toBe(2); // API container + worker container

      // 4. init-schemas.sh creates schema, creates/updates role with pw var, revokes public, sets search_path
      expect(initSchemas).toContain(svc.passwordVar);
      expect(initSchemas).toContain(`CREATE SCHEMA IF NOT EXISTS ${svc.schema};`);
      expect(initSchemas).toContain(`CREATE ROLE ${svc.role} WITH LOGIN PASSWORD`);
      expect(initSchemas).toContain(`ALTER ROLE ${svc.role} WITH LOGIN PASSWORD`);
      expect(initSchemas).toContain(`GRANT USAGE, CREATE ON SCHEMA ${svc.schema} TO ${svc.role};`);
      expect(initSchemas).toContain(`ALTER ROLE ${svc.role} SET search_path TO ${svc.schema};`);

      // 5. grant-service-roles.sql restricts each schema to its own role only
      expect(grantSql).toContain(`GRANT USAGE ON SCHEMA ${svc.schema} TO ${svc.role};`);
      expect(grantSql).toContain(`GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA ${svc.schema} TO ${svc.role};`);
      for (const other of SERVICE_MATRIX) {
        if (other.role !== svc.role) {
          expect(grantSql).toMatch(
            new RegExp(`REVOKE ALL ON SCHEMA ${svc.schema} FROM .*${other.role}`),
          );
        }
      }

      // 6. Prisma schema & scripts agree on env var, schema, and Alpine/Linux binaryTargets
      const prismaSchema = readRepoFile(`services/${svc.dir}/prisma/schema.prisma`);
      expect(prismaSchema).toContain(`url      = env("${svc.dbUrlVar}")`);
      expect(prismaSchema).toContain('linux-musl-openssl-3.0.x');
      expect(migrateScript).toContain(svc.migrateUrlVar);
      expect(migrateScript).toContain(svc.schema);
      expect(prismaAllScript).toContain(svc.migrateUrlVar);
      expect(prismaAllScript).toContain(svc.dbUrlVar);

      // 7. Ports match across Compose and .env.example
      expect(compose).toContain(`${svc.portVar}: \${${svc.portVar}:-${svc.defaultPort}}`);
    }
  });

  it('configures WEB_PORT=5173 consistently across .env.example, Docker Compose, web Dockerfile, gateway CORS, and package.json', () => {
    const envExample = readRepoFile('.env.example');
    const compose = readRepoFile('docker-compose.yml');
    const webDockerfile = readRepoFile('apps/web/Dockerfile');
    const gateway = readRepoFile('services/gateway/src/index.ts');
    const pkg = JSON.parse(readRepoFile('package.json')) as { scripts: Record<string, string> };

    expect(envExample).toContain('WEB_PORT=5173');
    expect(envExample).toContain('APP_URL="http://localhost:5173"');
    expect(envExample).toContain('GATEWAY_PORT=8080');
    expect(envExample).toContain('SIMULATORS_PORT=4006');

    expect(compose).toContain('APP_URL: ${APP_URL:-http://localhost:5173}');
    expect(compose).toContain('WEB_PORT: ${WEB_PORT:-5173}');
    expect(compose).toContain('"${WEB_PORT:-5173}:${WEB_PORT:-5173}"');

    expect(webDockerfile).toContain('EXPOSE 5173');
    expect(webDockerfile).toContain('${WEB_PORT:-5173}');

    expect(gateway).toContain('process.env.WEB_PORT || 5173');
    expect(pkg.scripts['dev:web']).toContain('WEB_PORT:-5173');
  });

  it('keeps secrets out of Git and templates, and rejects development passwords in production', () => {
    const gitignore = readRepoFile('.gitignore');
    const envExample = readRepoFile('.env.example');

    expect(gitignore).toMatch(/^\.env\*?$/m);
    expect(gitignore).toContain('!.env.example');

    // Every required and optional template variable must be present in .env.example
    for (const requiredKey of [
      'VITE_GATEWAY_URL',
      'POSTGRES_ADMIN_URL',
      'DATABASE_URL_APP_PAYMENT',
      'DATABASE_URL_ALLOC_ADMIT',
      'DATABASE_URL_SCAN_SCORE',
      'DATABASE_URL_RESULTS',
      'DATABASE_URL_NOTIFICATION',
      'MIGRATE_URL_APP_PAYMENT',
      'MIGRATE_URL_ALLOC_ADMIT',
      'MIGRATE_URL_SCAN_SCORE',
      'MIGRATE_URL_RESULTS',
      'MIGRATE_URL_NOTIFICATION',
      'APP_PAYMENT_URL',
      'ALLOC_ADMIT_URL',
      'SCAN_SCORE_URL',
      'RESULTS_URL',
      'NOTIFICATION_URL',
      'SIMULATORS_URL',
      'DISABLE_HMR',
    ]) {
      expect(envExample).toMatch(new RegExp(`^${requiredKey}=`, 'm'));
    }

    // Sensitive fields must remain blank in .env.example
    for (const secretKey of [
      'POSTGRES_PASSWORD=',
      'SVC_APP_PAYMENT_PASSWORD=',
      'SVC_ALLOC_ADMIT_PASSWORD=',
      'SVC_SCAN_SCORE_PASSWORD=',
      'SVC_RESULTS_PASSWORD=',
      'SVC_NOTIFICATION_PASSWORD=',
      'MINIO_ROOT_USER=',
      'MINIO_ROOT_PASSWORD=',
      'JWT_SECRET=',
      'QR_HMAC_SECRET=',
      'DEPT_WEBHOOK_HMAC_SECRET=',
    ]) {
      expect(envExample).toMatch(new RegExp(`^${secretKey}$`, 'm'));
    }

    // Unreplaced template placeholder must be rejected cleanly
    expect(() =>
      validateServiceEnv(
        {
          serviceName: 'app-payment-api',
          portVar: 'APP_PAYMENT_PORT',
          database: { envVar: 'DATABASE_URL_APP_PAYMENT', expectedSchema: 'app_payment_schema' },
        },
        {
          NODE_ENV: 'development',
          APP_PAYMENT_PORT: '4001',
          DATABASE_URL_APP_PAYMENT:
            'postgresql://svc_app_payment:<SVC_APP_PAYMENT_PASSWORD>@localhost:5432/parikshahub?schema=app_payment_schema',
        },
      ),
    ).toThrow(/placeholder/i);

    // Production validation must reject dev/placeholder DB passwords passed via env object
    expect(() =>
      validateServiceEnv(
        {
          serviceName: 'app-payment-api',
          portVar: 'APP_PAYMENT_PORT',
          database: { envVar: 'DATABASE_URL_APP_PAYMENT', expectedSchema: 'app_payment_schema' },
        },
        {
          NODE_ENV: 'production',
          APP_PAYMENT_PORT: '4001',
          DATABASE_URL_APP_PAYMENT:
            'postgresql://svc_app_payment:pariksha_dev@postgres:5432/parikshahub?schema=app_payment_schema',
        },
      ),
    ).toThrow(EnvValidationError);
  });

  it('verifies browser-only VITE_GATEWAY_URL exposure, loopback internal ports, DISABLE_HMR, POSTGRES_ADMIN_URL, and zero ignored env vars', () => {
    const compose = readRepoFile('docker-compose.yml');
    const envExample = readRepoFile('.env.example');
    const viteConfig = readRepoFile('vite.config.ts');
    const migrateScript = readRepoFile('scripts/migrate-and-grant.mjs');
    const streamConsumer = readRepoFile('packages/shared/src/messaging/streamConsumer.ts');
    const notifApi = readRepoFile('services/notification/src/index.ts');
    const notifWorker = readRepoFile('services/notification/src/worker.ts');

    // 1. DISABLE_HMR passed to web container and honored in vite.config.ts
    expect(compose).toContain('DISABLE_HMR: ${DISABLE_HMR:-false}');
    expect(viteConfig).toContain("process.env.DISABLE_HMR !== 'true'");
    expect(viteConfig).toContain("process.env.DISABLE_HMR === 'true'");

    // 2. VITE_GATEWAY_URL is browser-accessible (localhost, not Docker DNS gateway:) and is the ONLY VITE_* var in repo
    expect(compose).toContain('VITE_GATEWAY_URL: ${VITE_GATEWAY_URL:-http://localhost:8080}');
    const viteMatches = new Set([
      ...(envExample.match(/\bVITE_[A-Z0-9_]+/g) ?? []),
      ...(compose.match(/\bVITE_[A-Z0-9_]+/g) ?? []),
      ...(readRepoFile('src/App.tsx').match(/\bVITE_[A-Z0-9_]+/g) ?? []),
    ]);
    expect([...viteMatches]).toEqual(['VITE_GATEWAY_URL']);

    // 3. Only gateway (8080) and web (5173) bind non-loopback ports in docker-compose.yml
    const portMappings = [...compose.matchAll(/^\s*-\s*"([^"]+)"/gm)].map((m) => m[1]);
    const publicBindings = portMappings.filter((p) => !p.startsWith('127.0.0.1:'));
    expect(publicBindings).toEqual([
      '${GATEWAY_PORT:-8080}:${GATEWAY_PORT:-8080}',
      '${WEB_PORT:-5173}:${WEB_PORT:-5173}',
    ]);

    // 4. POSTGRES_ADMIN_URL is strictly validated and privilege-checked
    expect(migrateScript).toContain('Missing required POSTGRES_ADMIN_URL');
    expect(migrateScript).toContain('rolsuper');

    // 5. Every env var in .env.example is actively consumed (no dead/silently-ignored vars)
    const declaredVars = envExample
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#') && line.includes('='))
      .map((line) => line.split('=')[0].trim());

    expect(declaredVars).not.toContain('POSTGRES_HOST');
    expect(declaredVars).not.toContain('GEMINI_API_KEY');
    expect(streamConsumer).toContain('DISPATCH_STALE_MS');
    expect(notifApi).toContain('SMS_RECEIPT_TIMEOUT_MS');
    expect(notifWorker).toContain('SMS_RECEIPT_TIMEOUT_MS');

    const searchableRepoText = [
      compose,
      viteConfig,
      migrateScript,
      readRepoFile('scripts/prisma-all.mjs'),
      readRepoFile('packages/shared/src/config/env.ts'),
      streamConsumer,
      readRepoFile('services/gateway/src/index.ts'),
      notifApi,
      notifWorker,
      readRepoFile('services/simulators/src/index.ts'),
      readRepoFile('src/App.tsx'),
      readRepoFile('apps/web/Dockerfile'),
      readRepoFile('infra/minio/init-buckets.sh'),
      readRepoFile('infra/postgres/init-schemas.sh'),
    ].join('\n');

    for (const key of declaredVars) {
      expect(searchableRepoText).toContain(key);
    }

    // 6. Invalid numeric tuning env vars fail fast rather than being silently ignored
    expect(() =>
      validateServiceEnv(
        {
          serviceName: 'notification-worker',
          database: { envVar: 'DATABASE_URL_NOTIFICATION', expectedSchema: 'notification_schema' },
        },
        {
          NODE_ENV: 'development',
          DATABASE_URL_NOTIFICATION:
            'postgresql://svc_notification:localpass@localhost:5432/parikshahub?schema=notification_schema',
          SMS_RECEIPT_TIMEOUT_MS: 'not_a_number',
        },
      ),
    ).toThrow(/SMS_RECEIPT_TIMEOUT_MS must be a positive integer/);
  });

  it('enforces LF line endings on bind-mounted shell/SQL files, IPv4 127.0.0.1 container healthchecks, and Windows bootstrap coverage', () => {
    const compose = readRepoFile('docker-compose.yml');
    const migrateScript = readRepoFile('scripts/migrate-and-grant.mjs');
    const bootstrapPs1 = readRepoFile('scripts/bootstrap-windows.ps1');

    // 1. Bind-mounted scripts must remain pure LF without UTF-8 BOM for Alpine /bin/sh & Postgres initdb
    for (const relPath of [
      'infra/postgres/init-schemas.sh',
      'infra/minio/init-buckets.sh',
      'infra/postgres/grant-service-roles.sql',
    ]) {
      const raw = fs.readFileSync(path.join(ROOT, relPath));
      expect(raw.includes(13)).toBe(false);
      expect(raw.subarray(0, 3).equals(Buffer.from([0xef, 0xbb, 0xbf]))).toBe(false);
    }

    // 2. Alpine container healthchecks probe 127.0.0.1 (not localhost/::1) and web service defines healthcheck
    expect(compose).not.toMatch(/wget -qO- http:\/\/localhost:/);
    expect(compose).toContain('wget -qO- http://127.0.0.1:${WEB_PORT:-5173}/');
    expect(compose).toContain('WEB_PORT: ${WEB_PORT:-5173}');

    // 3. migrate-and-grant.mjs idempotently ensures schemas & roles and never logs secret passwords
    expect(migrateScript).toContain('CREATE SCHEMA IF NOT EXISTS');
    expect(migrateScript).toContain("set_config('pariksha.role_pw'");

    // 4. Windows bootstrap script covers full stack lifecycle without forcing destructive reset by default
    expect(bootstrapPs1).toContain('Set-StrictMode -Version Latest');
    expect(bootstrapPs1).toContain('[switch]$Reset');
    expect(bootstrapPs1).toContain('docker compose down -v --remove-orphans');
    expect(bootstrapPs1).toContain('npm run prisma:migrate');
    expect(bootstrapPs1).toContain('npm run seed');
    expect(bootstrapPs1).toContain('npm run test:infra');
    expect(bootstrapPs1).toContain('npm run scenario -- --seed=20260401');
  });
});
