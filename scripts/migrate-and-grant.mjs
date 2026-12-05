import 'dotenv/config';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';

const { Client } = pg;

const schemas = [
  {
    name: 'app-payment',
    schema: 'app_payment_schema',
    role: 'svc_app_payment',
    passwordKey: 'SVC_APP_PAYMENT_PASSWORD',
    envKey: 'DATABASE_URL_APP_PAYMENT',
    migrateKey: 'MIGRATE_URL_APP_PAYMENT',
  },
  {
    name: 'alloc-admit',
    schema: 'alloc_admit_schema',
    role: 'svc_alloc_admit',
    passwordKey: 'SVC_ALLOC_ADMIT_PASSWORD',
    envKey: 'DATABASE_URL_ALLOC_ADMIT',
    migrateKey: 'MIGRATE_URL_ALLOC_ADMIT',
  },
  {
    name: 'scan-score',
    schema: 'scan_score_schema',
    role: 'svc_scan_score',
    passwordKey: 'SVC_SCAN_SCORE_PASSWORD',
    envKey: 'DATABASE_URL_SCAN_SCORE',
    migrateKey: 'MIGRATE_URL_SCAN_SCORE',
  },
  {
    name: 'results',
    schema: 'results_schema',
    role: 'svc_results',
    passwordKey: 'SVC_RESULTS_PASSWORD',
    envKey: 'DATABASE_URL_RESULTS',
    migrateKey: 'MIGRATE_URL_RESULTS',
  },
  {
    name: 'notification',
    schema: 'notification_schema',
    role: 'svc_notification',
    passwordKey: 'SVC_NOTIFICATION_PASSWORD',
    envKey: 'DATABASE_URL_NOTIFICATION',
    migrateKey: 'MIGRATE_URL_NOTIFICATION',
  },
];

function assertSafeIdentifier(identifier, kind) {
  if (!/^[a-z][a-z0-9_]*$/.test(identifier)) {
    throw new Error(`Unsafe PostgreSQL ${kind} identifier: ${identifier}`);
  }
}

function validatePostgresUrl(envKey, expectedSchema) {
  const url = process.env[envKey]?.trim();
  if (!url) {
    throw new Error(`Missing required ${envKey}`);
  }
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error(`${envKey} is not a valid URL`);
  }
  if (parsed.protocol !== 'postgresql:' && parsed.protocol !== 'postgres:') {
    throw new Error(`${envKey} must use postgresql://`);
  }
  if (!parsed.username || !parsed.password) {
    throw new Error(`${envKey} must include database username and password`);
  }
  if (/^<[^>]+>$/.test(decodeURIComponent(parsed.password))) {
    throw new Error(`${envKey} still contains an unreplaced password placeholder`);
  }
  if (expectedSchema && parsed.searchParams.get('schema') !== expectedSchema) {
    throw new Error(`${envKey} must specify ?schema=${expectedSchema}`);
  }
  return url;
}

const validatedUrls = new Map();
for (const svc of schemas) {
  assertSafeIdentifier(svc.schema, 'schema');
  assertSafeIdentifier(svc.role, 'role');
  validatedUrls.set(svc.migrateKey, validatePostgresUrl(svc.migrateKey, svc.schema));
}

const adminUrl = (() => {
  const url = process.env.POSTGRES_ADMIN_URL?.trim();
  if (!url) {
    throw new Error('Missing required POSTGRES_ADMIN_URL for schema/role administration');
  }
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error('POSTGRES_ADMIN_URL is not a valid URL');
  }
  if (parsed.protocol !== 'postgresql:' && parsed.protocol !== 'postgres:') {
    throw new Error('POSTGRES_ADMIN_URL must use postgresql://');
  }
  if (!parsed.username || !parsed.password) {
    throw new Error('POSTGRES_ADMIN_URL must include database username and password');
  }
  if (/^<[^>]+>$/.test(decodeURIComponent(parsed.password))) {
    throw new Error('POSTGRES_ADMIN_URL still contains an unreplaced password placeholder');
  }
  return url;
})();

const adminClient = new Client({ connectionString: adminUrl });
await adminClient.connect();
try {
  const privRes = await adminClient.query(
    `SELECT current_user AS role_name, r.rolsuper, r.rolcreaterole
     FROM pg_roles r
     WHERE r.rolname = current_user`,
  );
  const priv = privRes.rows[0];
  if (!priv) {
    throw new Error('POSTGRES_ADMIN_URL could not resolve current PostgreSQL role');
  }

  if (priv.rolsuper) {
    await adminClient.query('REVOKE ALL ON SCHEMA public FROM PUBLIC');
    for (const svc of schemas) {
      await adminClient.query(`CREATE SCHEMA IF NOT EXISTS ${svc.schema}`);
      await adminClient.query(`REVOKE ALL ON SCHEMA ${svc.schema} FROM PUBLIC`);
    }
  } else {
    const schemaOwnerRes = await adminClient.query(
      `SELECT nspname, pg_get_userbyid(nspowner) AS owner_name
       FROM pg_namespace
       WHERE nspname = ANY($1::text[])`,
      [schemas.map((s) => s.schema)],
    );
    const missingSchemas = schemas
      .map((s) => s.schema)
      .filter((name) => !schemaOwnerRes.rows.some((r) => r.nspname === name));
    const nonOwned = schemaOwnerRes.rows
      .filter((r) => r.owner_name !== priv.role_name)
      .map((r) => r.nspname);
    if (missingSchemas.length > 0 || nonOwned.length > 0) {
      throw new Error(
        `POSTGRES_ADMIN_URL role "${priv.role_name}" lacks superuser or schema ownership privileges (missing: [${missingSchemas.join(', ')}], non-owned: [${nonOwned.join(', ')}])`,
      );
    }
  }

  for (const svc of schemas) {
    const rolePassword = process.env[svc.passwordKey]?.trim();
    const roleExistsRes = await adminClient.query('SELECT 1 FROM pg_roles WHERE rolname = $1', [svc.role]);
    const roleExists = (roleExistsRes.rowCount ?? 0) > 0;

    if (rolePassword) {
      if (/^<[^>]+>$/.test(rolePassword)) {
        throw new Error(`${svc.passwordKey} still contains an unreplaced placeholder`);
      }
      if (!priv.rolsuper && !priv.rolcreaterole) {
        if (!roleExists) {
          throw new Error(
            `PostgreSQL role "${svc.role}" does not exist and POSTGRES_ADMIN_URL role "${priv.role_name}" cannot create roles`,
          );
        }
      } else {
        await adminClient.query('BEGIN');
        try {
          await adminClient.query("SELECT set_config('pariksha.role_pw', $1, true)", [rolePassword]);
          await adminClient.query(
            `DO $do$
             DECLARE pw text := current_setting('pariksha.role_pw', true);
             BEGIN
               IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '${svc.role}') THEN
                 EXECUTE format('CREATE ROLE ${svc.role} WITH LOGIN PASSWORD %L', pw);
               ELSE
                 EXECUTE format('ALTER ROLE ${svc.role} WITH LOGIN PASSWORD %L', pw);
               END IF;
             END
             $do$`,
          );
          await adminClient.query('COMMIT');
        } catch (err) {
          await adminClient.query('ROLLBACK').catch(() => {});
          throw err;
        }
        await adminClient.query(`ALTER ROLE ${svc.role} SET search_path TO ${svc.schema}`);
        await adminClient.query(`GRANT USAGE, CREATE ON SCHEMA ${svc.schema} TO ${svc.role}`);
      }
    } else if (!roleExists) {
      throw new Error(
        `PostgreSQL role "${svc.role}" does not exist. Set ${svc.passwordKey} or initialize roles before migrating.`,
      );
    }
  }

  for (const svc of schemas) {
    const schemaPath = path.resolve('services', svc.name, 'prisma', 'schema.prisma');
    const url = validatedUrls.get(svc.migrateKey);

    console.log(`Running migrations for ${svc.name} (${svc.schema})...`);
    try {
      execSync(`npx prisma migrate deploy --schema="${schemaPath}"`, {
        stdio: 'inherit',
        env: { ...process.env, [svc.envKey]: url },
      });
    } catch {
      throw new Error(`Prisma migration failed for ${svc.name} (${svc.schema})`);
    }
  }

  const grantSql = fs.readFileSync(path.resolve('infra/postgres/grant-service-roles.sql'), 'utf8');
  await adminClient.query(grantSql);
  console.log('All 5 schemas migrated and service role grants applied.');
} finally {
  await adminClient.end();
}
