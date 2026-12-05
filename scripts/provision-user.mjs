#!/usr/bin/env node
/**
 * Safe production/staging user provisioning CLI for ParikshaHub.
 *
 * Creates or updates a user directly in app_payment_schema.applicants using
 * salted scrypt password hashing (matching packages/shared/src/crypto/auth.ts).
 *
 * Security design:
 * - Passwords are NEVER accepted as CLI arguments (avoiding shell history & ps leaks).
 * - Password is read exclusively from PROVISION_USER_PASSWORD env var or stdin.
 * - Password values are never logged.
 *
 * Example (PowerShell):
 *   $env:PROVISION_USER_PASSWORD = Read-Host -AsSecureString | ConvertFrom-SecureString -AsPlainText
 *   node scripts/provision-user.mjs --email admin@ssrb.gov.in --role ADMIN --name "Chief Exam Controller" --phone 9848011002
 *   Remove-Item Env:PROVISION_USER_PASSWORD
 *
 * Example (Linux/macOS):
 *   read -rs PROVISION_USER_PASSWORD && export PROVISION_USER_PASSWORD
 *   node scripts/provision-user.mjs --email admin@ssrb.gov.in --role ADMIN --name "Chief Exam Controller" --phone 9848011002
 *   unset PROVISION_USER_PASSWORD
 */
import 'dotenv/config';
import { randomBytes, randomUUID, scryptSync } from 'node:crypto';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import pg from 'pg';

export const ALLOWED_ROLES = [
  'CANDIDATE',
  'ADMIN',
  'EXPERT',
  'SCANNER_OP',
  'FINANCE',
  'DEPARTMENT',
  'HELPDESK',
];

export function hashScryptPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

export function parseProvisionArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--password') {
      throw new Error('Refusing --password CLI argument. Pass password via PROVISION_USER_PASSWORD env var or stdin.');
    }
    if (token.startsWith('--')) {
      const key = token.slice(2);
      const val = argv[i + 1];
      if (!val || val.startsWith('--')) {
        throw new Error(`Missing value for --${key}`);
      }
      args[key] = val.trim();
      i += 1;
    }
  }
  return args;
}

export function validateProvisionInput(input, password, nodeEnv = process.env.NODE_ENV || 'development') {
  const email = String(input.email || '').trim().toLowerCase();
  const role = String(input.role || '').trim().toUpperCase();
  const fullName = String(input.name || '').trim();
  const phone = String(input.phone || '').trim();
  const dob = String(input.dob || '1990-01-01').trim();
  const departmentId = input.department ? String(input.department).trim() : null;

  if (!email || !email.includes('@')) {
    throw new Error('Valid --email is required.');
  }
  if (!ALLOWED_ROLES.includes(role)) {
    throw new Error(`--role must be one of: ${ALLOWED_ROLES.join(', ')}`);
  }
  if (fullName.length < 2) {
    throw new Error('--name must be at least 2 characters.');
  }
  if (phone.length < 8) {
    throw new Error('--phone must be at least 8 characters.');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
    throw new Error('--dob must use YYYY-MM-DD format.');
  }
  if (role === 'DEPARTMENT' && !departmentId) {
    throw new Error('--department (e.g. DEPT_REVENUE) is required when --role DEPARTMENT.');
  }

  const minLen = nodeEnv === 'production' ? 12 : 8;
  if (!password || password.length < minLen) {
    throw new Error(
      `Password must be provided via PROVISION_USER_PASSWORD or stdin and be at least ${minLen} characters (${nodeEnv} mode).`,
    );
  }

  return {
    email,
    role,
    fullName,
    phone,
    dob,
    departmentId: role === 'DEPARTMENT' ? departmentId : null,
  };
}

function readPasswordFromEnvOrStdin() {
  const fromEnv = process.env.PROVISION_USER_PASSWORD;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv.trim();
  }
  if (!process.stdin.isTTY) {
    return fs.readFileSync(0, 'utf8').trim();
  }
  return '';
}

async function main() {
  const rawArgs = parseProvisionArgs(process.argv.slice(2));
  const password = readPasswordFromEnvOrStdin();
  const validated = validateProvisionInput(rawArgs, password);

  const dbUrl = process.env.DATABASE_URL_APP_PAYMENT?.trim();
  if (!dbUrl) {
    throw new Error('Missing DATABASE_URL_APP_PAYMENT in environment or .env');
  }

  const passwordHash = hashScryptPassword(password);
  const client = new pg.Client({ connectionString: dbUrl });
  await client.connect();
  try {
    const res = await client.query(
      `INSERT INTO applicants (id, email, phone, full_name, dob, role, department_id, password_hash)
       VALUES ($1, $2, $3, $4, $5::date, $6::"UserRole", $7, $8)
       ON CONFLICT (email) DO UPDATE SET
         phone = EXCLUDED.phone,
         full_name = EXCLUDED.full_name,
         role = EXCLUDED.role,
         department_id = EXCLUDED.department_id,
         password_hash = EXCLUDED.password_hash
       RETURNING id, email, role::text AS role, department_id`,
      [
        randomUUID(),
        validated.email,
        validated.phone,
        validated.fullName,
        validated.dob,
        validated.role,
        validated.departmentId,
        passwordHash,
      ],
    );
    const row = res.rows[0];
    console.log(
      `Provisioned user successfully: id=${row.id} email=${row.email} role=${row.role} department=${row.department_id ?? 'none'}`,
    );
  } finally {
    await client.end();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error('[provision-user] Error:', err instanceof Error ? err.message : String(err));
    process.exit(1);
  });
}
