# ParikshaHub — Production Deployment & Operations Guide

This guide documents the exact infrastructure, configuration, build, migration, startup, health verification, safe account provisioning, and rollback steps for deploying ParikshaHub in `NODE_ENV=production`.

---

## 1. Required Infrastructure

| Component | Version / Requirement | Persistence & Security Notes |
|---|---|---|
| **PostgreSQL** | 16.x (`postgres:16-alpine` or managed RDS/Cloud SQL) | Persistent volume `pg_data`; 5 isolated schemas (`app_payment_schema`, `alloc_admit_schema`, `scan_score_schema`, `results_schema`, `notification_schema`) with dedicated least-privilege roles (`svc_*`). Cross-schema access is revoked by `infra/postgres/grant-service-roles.sql`. |
| **Redis** | 7.x (`redis:7-alpine` or managed Redis) | Persistent volume `redis_data` with `--appendonly yes --maxmemory-policy noeviction` (mandatory for Redis Streams `stream:domain-events` and BullMQ queues `q.*`). |
| **MinIO / S3-Compatible Storage** | Private object storage (`pgsty/minio` + `pgsty/mc`, or S3/GCS-S3) | Persistent volume `minio_data`; 3 private buckets (`candidate-photos`, `admit-cards`, `answer-sheets`) locked via `mc anonymous set none`. All downloads flow through authenticated service endpoints. |
| **Compute (Docker Host / Orchestrator)** | Docker Engine 24+ & Docker Compose v2 (Linux containers) | Runs 16 runtime containers: `postgres`, `redis`, `minio`, `gateway`, `web`, `simulators`, 5 API services (`*-api`), and 5 background workers (`*-worker`), plus 2 one-shot init containers (`minio-init`, `migrate`). |
| **TLS Reverse Proxy (Public Deployment)** | Nginx / Caddy / Cloud Load Balancer | Terminates HTTPS (`443`) for both the Web UI (`APP_URL`, e.g. `https://portal.example.com` → `web:5173`) and API Gateway (`VITE_GATEWAY_URL`, e.g. `https://api.example.com` → `gateway:8080`). Internal service ports in `docker-compose.yml` are already bound to `127.0.0.1`. |

---

## 2. Production Environment Variables & Secret Validation

Copy `.env.example` to an untracked `.env` on the target host (`chmod 600 .env` on Linux) and populate **every** blank secret. Do **not** commit `.env`.

### Required Secrets (All Validated at Startup by `validateServiceEnv`)
- `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`
- 5 unique service role passwords: `SVC_APP_PAYMENT_PASSWORD`, `SVC_ALLOC_ADMIT_PASSWORD`, `SVC_SCAN_SCORE_PASSWORD`, `SVC_RESULTS_PASSWORD`, `SVC_NOTIFICATION_PASSWORD`
- `MINIO_ROOT_USER`, `MINIO_ROOT_PASSWORD` (min **12 chars** in production)
- `JWT_SECRET`, `QR_HMAC_SECRET`, `DEPT_WEBHOOK_HMAC_SECRET` (min **32 chars** random hex/base64 each in production)
- Matching connection URLs (`POSTGRES_ADMIN_URL`, `DATABASE_URL_*`, `MIGRATE_URL_*`) for host-side migration/provisioning commands.

### Required Public URLs & Mode Flags
```env
NODE_ENV=production
APP_URL="https://portal.your-domain.example"
VITE_GATEWAY_URL="https://api.your-domain.example"
DISABLE_HMR=true
```
> For a local production smoke test on a single machine without a public domain, use `APP_URL="http://localhost:5173"` and `VITE_GATEWAY_URL="http://localhost:8080"`.

### Automatic Production Enforcement
When `NODE_ENV=production`:
1. **Secret Validation (`packages/shared/src/config/env.ts`):** Every service fails fast on startup if any secret is missing, contains `<PLACEHOLDER>`, matches dev patterns (`pariksha_dev`, `change_me`, `dev_only`, etc.), or fails length minimums (`32` chars for HMAC/JWT secrets, `12` chars for MinIO password).
2. **Demo Quick-Sign-In Disabled:** `POST /api/auth/demo-login` returns HTTP `403`.
3. **Fault Injection Disabled:** `PUT /sim/admin/faults` returns HTTP `403` (and always requires an `ADMIN` JWT).
4. **Strict CORS (`services/gateway/src/middleware.ts`):** Gateway allows **only** the origin(s) listed in `APP_URL` (blocking `localhost:5173`, `localhost:3000`, and all third-party origins).
5. **Auth & Session Model (Zero Auth Cookies):** Authentication uses stateless `Authorization: Bearer <JWT>` tokens held strictly in browser JS memory (`src/lib/api.ts`) — zero auth cookies (`Set-Cookie`) and zero `localStorage`/`sessionStorage` token storage. Because no session cookies are set, there is no cross-site cookie CSRF surface; TLS termination at the reverse proxy protects Bearer tokens in transit. Gateway also strips client-supplied `x-auth-*` headers and sets `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.

---

## 3. Build, Database Migration & Startup

### Step 1: Validate Environment, Dependencies & Prisma Clients (Host)
```bash
npm ci --no-audit --no-fund
npm run prisma:validate
npm run prisma:generate
npm run lint
npm run build
```
*(On Windows PowerShell, the same 5 commands run identically.)*

### Step 2: Build Images, Run Migrations & Start Production Stack
```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build -d
```
Startup order enforced by Compose `depends_on`:
1. `postgres`, `redis`, `minio` start and pass healthchecks.
2. `pariksha-minio-init` creates all 3 private buckets (`mc anonymous set none`) and exits `0`.
3. `pariksha-migrate` runs `node scripts/migrate-and-grant.mjs`: creates/verifies all 5 schemas & `svc_*` roles, deploys all Prisma migrations (`prisma migrate deploy`), and applies `infra/postgres/grant-service-roles.sql` before exiting `0`.
4. All 5 APIs, 5 background workers, `simulators`, `gateway`, and `web` (running `npm run build && vite preview`) start with `restart: unless-stopped`.

### Step 3: Verify Health of All Containers & Workers
```bash
# 1. Confirm init containers exited (0) and all 16 runtime containers show healthy / up
docker compose -f docker-compose.yml -f docker-compose.prod.yml ps

# 2. Verify Gateway readiness across all 6 upstreams (must return HTTP 200 with "ok": true)
curl -fsS http://localhost:8080/health/ready

# 3. Verify Web UI responds HTTP 200
curl -fsSI http://localhost:5173/

# 4. Verify demo-login is strictly blocked in production (must return HTTP 403)
curl -i -X POST http://localhost:8080/api/auth/demo-login \
  -H "Content-Type: application/json" \
  -d '{"role":"ADMIN"}'
```

---

## 4. Creating Demo & Staff Accounts Safely in Production

Because `POST /api/auth/demo-login` is disabled in production and `POST /api/auth/register` always creates `CANDIDATE` accounts, use **`scripts/provision-user.mjs`** on the deployment host (never commit passwords or pass passwords as command-line arguments).

### Linux / macOS (Bash)
```bash
# Prompts silently without echoing to terminal or shell history
read -rsp "Enter strong password (>=12 chars): " PROVISION_USER_PASSWORD && echo
export PROVISION_USER_PASSWORD

node scripts/provision-user.mjs \
  --email admin@ssrb.gov.in \
  --role ADMIN \
  --name "Dr. Rajendra Rao (Admin)" \
  --phone 9848011002

# Repeat for SCANNER_OP, EXPERT, FINANCE, DEPARTMENT (--department DEPT_REVENUE), HELPDESK
unset PROVISION_USER_PASSWORD
```

### Windows (PowerShell 7+)
```powershell
$sec = Read-Host "Enter strong password (>=12 chars)" -AsSecureString
$env:PROVISION_USER_PASSWORD = [System.Net.NetworkCredential]::new('', $sec).Password

node scripts/provision-user.mjs --email admin@ssrb.gov.in --role ADMIN --name "Dr. Rajendra Rao (Admin)" --phone 9848011002
node scripts/provision-user.mjs --email scanner@ssrb.gov.in --role SCANNER_OP --name "Meenakshi Iyer" --phone 9848011003
node scripts/provision-user.mjs --email evaluator@ssrb.gov.in --role EXPERT --name "Dr. S. Narayanan" --phone 9848011004
node scripts/provision-user.mjs --email finance@ssrb.gov.in --role FINANCE --name "Karthikeya Varma" --phone 9848011005
node scripts/provision-user.mjs --email department@ssrb.gov.in --role DEPARTMENT --department DEPT_REVENUE --name "Lakshmi Narasimhan" --phone 9848011006
node scripts/provision-user.mjs --email helpdesk@ssrb.gov.in --role HELPDESK --name "Pranav Kulkarni" --phone 9848011007

Remove-Item Env:PROVISION_USER_PASSWORD
```
- Candidates can self-register directly at `/login` → **Register Candidate** (`POST /api/auth/register`).
- Share assessment demo credentials with reviewers via a private channel (never in Git, README, or public logs).

---

## 5. Pre-Deployment Backup & Rollback Procedure

### Before Any Production Upgrade
Always take a logical PostgreSQL snapshot before deploying new code or migrations:
```bash
docker exec pariksha-postgres pg_dump -U "$POSTGRES_USER" -d "${POSTGRES_DB:-parikshahub}" -Fc > "backup-$(date +%Y%m%d-%H%M%S).dump"
```

### Application Rollback (Zero Data Loss)
1. Check out the previous verified Git commit/tag:
   ```bash
   git checkout <previous-known-good-tag-or-sha>
   ```
2. Rebuild and restart stateless services while **preserving** `pg_data`, `redis_data`, and `minio_data` (never use `-v` during rollback):
   ```bash
   docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build -d --no-deps \
     app-payment-api app-payment-worker alloc-admit-api alloc-admit-worker \
     scan-score-api scan-score-worker results-api results-worker \
     notification-api notification-worker gateway web
   ```
3. Re-verify `curl -fsS http://localhost:8080/health/ready` and `docker compose -f docker-compose.yml -f docker-compose.prod.yml ps`.

### Database Rollback (Only If a Breaking Migration Was Applied)
1. Stop API and worker containers (keep `postgres` running):
   ```bash
   docker compose -f docker-compose.yml -f docker-compose.prod.yml stop \
     gateway web simulators app-payment-api app-payment-worker alloc-admit-api alloc-admit-worker \
     scan-score-api scan-score-worker results-api results-worker notification-api notification-worker
   ```
2. Restore the pre-deploy dump into PostgreSQL:
   ```bash
   docker exec -i pariksha-postgres pg_restore -U "$POSTGRES_USER" -d "${POSTGRES_DB:-parikshahub}" --clean --if-exists < backup-YYYYMMDD-HHMMSS.dump
   ```
3. Start the rolled-back containers with `docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d`.
