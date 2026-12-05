import 'dotenv/config';
import { execSync } from 'node:child_process';
import path from 'node:path';

const services = [
  {
    name: 'app-payment',
    schema: 'app_payment_schema',
    envKey: 'DATABASE_URL_APP_PAYMENT',
    migrateKey: 'MIGRATE_URL_APP_PAYMENT',
  },
  {
    name: 'alloc-admit',
    schema: 'alloc_admit_schema',
    envKey: 'DATABASE_URL_ALLOC_ADMIT',
    migrateKey: 'MIGRATE_URL_ALLOC_ADMIT',
  },
  {
    name: 'scan-score',
    schema: 'scan_score_schema',
    envKey: 'DATABASE_URL_SCAN_SCORE',
    migrateKey: 'MIGRATE_URL_SCAN_SCORE',
  },
  {
    name: 'results',
    schema: 'results_schema',
    envKey: 'DATABASE_URL_RESULTS',
    migrateKey: 'MIGRATE_URL_RESULTS',
  },
  {
    name: 'notification',
    schema: 'notification_schema',
    envKey: 'DATABASE_URL_NOTIFICATION',
    migrateKey: 'MIGRATE_URL_NOTIFICATION',
  },
];

const command = process.argv[2] || 'validate';

if (command === 'migrate') {
  await import('./migrate-and-grant.mjs');
  process.exit(0);
}

for (const svc of services) {
  const schemaPath = path.resolve('services', svc.name, 'prisma', 'schema.prisma');
  const configuredUrl = process.env[svc.migrateKey]?.trim() || process.env[svc.envKey]?.trim();

  // validate / generate only inspect PSL syntax offline and do not connect to a database.
  const offlineSyntaxUrl = `postgresql://offline:offline@localhost:5432/parikshahub?schema=${svc.schema}`;
  const env = {
    ...process.env,
    [svc.envKey]: configuredUrl || offlineSyntaxUrl,
  };

  console.log(`\n==> [${svc.name}] prisma ${command}`);
  if (command === 'validate') {
    execSync(`npx prisma validate --schema="${schemaPath}"`, { stdio: 'inherit', env });
  } else if (command === 'generate') {
    execSync(`npx prisma generate --schema="${schemaPath}"`, { stdio: 'inherit', env });
  } else {
    throw new Error(`Unsupported command: ${command}`);
  }
}
