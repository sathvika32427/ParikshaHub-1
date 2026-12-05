# ParikshaHub

Complete recruitment examination management platform for the **Saptagiri State Recruitment Board (SSRB-2026)**, built with 5 isolated event-driven services, PostgreSQL 16 (5 schemas & dedicated database roles), Redis 7 (Streams + BullMQ, AOF + `noeviction`), MinIO private object buckets, a stateless API Gateway, fault-injectable external simulators, and a multi-role React + TypeScript portal.

---

## Submission Links (Required Before Final Handoff)

- **Live Deployment URL:** `[PENDING — deploy using docker-compose.prod.yml and docs/deployment.md, then insert public HTTPS URL]`
- **3-Minute Walkthrough Video:** `[PENDING — record following docs/walkthrough-script.md (≤ 3 min, including live worker SIGKILL drill) and insert view-enabled link]`
- **Public GitHub Repository:** `[PENDING — verify latest commit is pushed and accessible in an incognito browser]`

---

## Prerequisites

- **Node.js `>= 20`** and **npm `>= 10`** (tested on Node `v22` / npm `10.9`)
- **Docker Desktop** (Windows/macOS, **Linux containers mode** enabled) or **Docker Engine + Docker Compose v2** (Linux)
- **Windows:** PowerShell `5.1+` or PowerShell `7+`
- **Free local host ports:** `5173` (Web UI), `8080` (API Gateway), `4001–4006` (services/simulators on `127.0.0.1`), `5432` (PostgreSQL), `6379` (Redis), `9000–9001` (MinIO)

---

## Quick Start

### Option A: Windows (Docker Desktop + PowerShell — One Command)

Run from the repository root in **PowerShell 5.1+ or PowerShell 7+** (with Docker Desktop running in Linux containers mode):

```powershell
powershell -ExecutionPolicy Bypass -File scripts/bootstrap-windows.ps1
```

The bootstrap script automatically:
1. Verifies `node >= 20`, `npm`, `docker`, `docker compose` v2, and an active Linux-mode Docker Desktop engine.
2. Verifies LF line endings on bind-mounted `.sh`/`.sql` files and preserves your existing `.env` (or generates a fresh untracked UTF-8 no-BOM `.env` with random secrets, without printing secret values).
3. Installs dependencies cleanly (`npm install`, no `--force` or `--legacy-peer-deps`), validates/generates all 5 Prisma clients, and starts the full Compose stack.
4. Waits for `pariksha-minio-init`, `pariksha-migrate`, `/health/ready` (`ok: true` across all 6 upstreams), and the Web UI (`http://localhost:5173`).
5. Runs `npm run prisma:migrate`, `npm run seed`, offline domain/config tests, `npm run test:infra`, and `npm run scenario -- --seed=20260401`.

Optional flags: `-SkipBuild`, `-SkipTests`, `-Reset` (explicit destructive volume wipe via `docker compose down -v --remove-orphans`).

### Option B: Linux / macOS (Fresh Clone)

```bash
# 1. Install dependencies & generate Prisma clients (uses lockfile, no --force needed)
npm install
npm run prisma:generate

# 2. Create local untracked .env from template and fill all 11 blank secret keys
cp .env.example .env
# Populate POSTGRES_PASSWORD, SVC_*_PASSWORD, MINIO_ROOT_USER/PASSWORD,
# JWT_SECRET, QR_HMAC_SECRET, DEPT_WEBHOOK_HMAC_SECRET, and DB URL passwords in .env

# 3. Start PostgreSQL, Redis, MinIO, Gateway, 5 APIs, 5 Workers, Simulators, and Web UI
docker compose up --build -d

# 4. Run Prisma migrations, schema grants, and seed demo data
npm run prisma:migrate
npm run seed
```

Open **`http://localhost:5173`** in your browser. API Gateway runs at **`http://localhost:8080`**.

### Environment Configuration

- All required environment variable names are documented in **`.env.example`** with all 11 secret fields intentionally left blank (`POSTGRES_PASSWORD`, `SVC_*_PASSWORD` × 5, `MINIO_ROOT_USER`, `MINIO_ROOT_PASSWORD`, `JWT_SECRET`, `QR_HMAC_SECRET`, `DEPT_WEBHOOK_HMAC_SECRET`).
- On Windows, `scripts/bootstrap-windows.ps1` **preserves your existing `.env`** if present, or generates a fresh untracked UTF-8 (no-BOM) `.env` with random secrets without printing secret values.
- Never commit `.env` to Git (`.gitignore` excludes `.env*` while keeping `!.env.example`).
- Every service validates its schema-scoped `DATABASE_URL_*` and signing secrets at startup (`validateServiceEnv`).

---

## Demo Accounts & Role Workspaces

In `NODE_ENV=development`, `/login` includes one-click **Development Role Quick-Sign-In** buttons (`POST /api/auth/demo-login`, strictly disabled with HTTP `403` when `NODE_ENV=production`). Quick-sign-in provisions the real PostgreSQL account below and issues an in-memory Bearer JWT (never stored in `localStorage`). Standard email/password login (`/api/auth/login`) and candidate self-registration (`/api/auth/register`) work in all environments.

| Role | Demo Account Email (`DEMO_PROFILE_MAP`) | Primary Portal Routes | Key Workflows |
|---|---|---|---|
| **Candidate** | `candidate@parikshahub.local` | `/candidate/apply`, `/candidate/payments`, `/candidate/admit-card`, `/candidate/objections`, `/candidate/results` | Registration, 3 district prefs, waiver/accessibility, ₹500 fee & timeout recovery, MinIO photo upload + urgent reissue, PDF/QR admit card, ₹100 objections, clock-gated result & mark-change diff |
| **Administrator** | `admin@parikshahub.local` | `/admin/centres`, `/admin/allocations`, `/admin/results`, `/admin/clock-faults`, `/admin/system-health` | Centre/shift capacity CRUD, emergency centre cancellation & reallocation, deterministic two-pass allocation, completeness-gated & scheduled result publication, numbered revisions, archive rebuild, SystemClock & fault injection, correlation trace explorer |
| **Scanning Operator** | `scanner@parikshahub.local` | `/scanner` | Privacy-safe shift roster picker (PII-free), resumable chunked OMR upload, mid-batch disconnect resume, duplicate batch rejection, unreadable sheet manual transcription, corrupt DLQ quarantine, offline attendance sync |
| **Evaluator (Expert)** | `evaluator@parikshahub.local` | `/evaluator` | Provisional/Revised/Final answer key publishing, answer overrides + dropped `+1` + multi-correct rules, objection adjudication (`UPHELD` → ₹100 refund), Page 3 z-score normalisation & version history |
| **Finance Officer** | `finance@parikshahub.local` | `/finance` | Fee obligation ledger, duplicate capture & anomaly visibility, batch reconciliation of stuck attempts, idempotent refund tracking |
| **Department Officer** | `department@parikshahub.local` (select any of 5 depts on `/login`) | `/department` | Published selected & `WITHDRAWN_REVISION` candidate lists scoped to own department, HMAC-signed webhook delivery receipts |
| **Helpdesk** | `helpdesk@parikshahub.local` | `/admin/centres`, `/admin/clock-faults`, `/verify-qr` | Read-only operational diagnostics, correlation trace lookup, public QR verification |
| **Public (Unauthenticated)** | — | `/`, `/verify-qr` | Clock-gated public merit list, revision audit trail, HMAC + active-version admit card QR verification |

> **Seeded Candidate Accounts (`npm run seed`):** `scripts/seed.mjs` also seeds 12 realistic candidates (`seed.candidate.01@parikshahub.local` through `seed.candidate.12@parikshahub.local`) with centres, payments, waivers, and accessibility flags. Their password is read from `SEED_ACCOUNT_SECRET` in `.env` (or derived deterministically when unset without writing plaintext credentials to disk).

---

## Scaling Workers & Managing the Stack

```bash
# Scale Admit Card and Notification workers independently without touching API containers
docker compose up -d --scale alloc-admit-worker=3 --scale notification-worker=2

# Inspect service health and gateway readiness
docker compose ps
curl http://localhost:8080/health/ready

# Stop containers while preserving PostgreSQL, Redis, and MinIO volumes
docker compose down

# Explicit clean reset (wipes volumes)
docker compose down -v --remove-orphans
```

---

## Running Tests, Scenario Runner & Load Test

```bash
# Offline suites (no Docker required)
npm run prisma:validate
npm run lint
npm run build
npm run test:unit
npx vitest run tests/infra/config-consistency.test.ts tests/infra/unit-shared-core.test.ts tests/infra/messaging-relays.test.ts

# Live stack integration, 18-scenario end-to-end runner & load test (requires running Docker stack + .env loaded)
npm run prisma:migrate
npm run seed
npm run test:infra
npm run scenario -- --seed=20260401
npm run load-test
```

> **Verification Transparency:** Offline domain unit tests, workflow regression tests, 60-trial randomized invariant fuzz tests, shared messaging/outbox unit tests, configuration consistency checks, Prisma schema validation/generation, TypeScript compilation, and Vite production builds execute directly without Docker. Live database isolation checks (`tests/infra/live-stack.test.ts`), `prisma:migrate`, `seed`, `scenario`, and `load-test` require a live Docker Compose environment running PostgreSQL 16, Redis 7, and MinIO.

---

## Production Deployment

A hardened production Docker Compose override (`docker-compose.prod.yml`) and full operations/rollback runbook ([`docs/deployment.md`](docs/deployment.md)) are included.

```bash
# 1. Verify build & Prisma schemas locally
npm ci --no-audit --no-fund
npm run prisma:validate
npm run lint
npm run build

# 2. Ensure .env contains NODE_ENV=production, your real APP_URL / VITE_GATEWAY_URL,
#    and strong random values for all 11 secret fields (never commit .env).

# 3. Build, run isolated schema migrations + role grants, and start all 16 services & workers
docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build -d

# 4. Verify all containers/workers are healthy and demo-login is blocked (HTTP 403)
docker compose -f docker-compose.yml -f docker-compose.prod.yml ps
curl -fsS http://localhost:8080/health/ready
```

### Creating Staff & Demo Accounts Safely in Production
Because `/api/auth/demo-login` is disabled in `NODE_ENV=production` and public registration only creates `CANDIDATE` users, provision staff/demo accounts directly via `scripts/provision-user.mjs` (reads password only from `PROVISION_USER_PASSWORD` or stdin — never CLI flags or Git):

```powershell
# PowerShell example (repeat for SCANNER_OP, EXPERT, FINANCE, DEPARTMENT, HELPDESK)
$sec = Read-Host "Strong password (>=12 chars)" -AsSecureString
$env:PROVISION_USER_PASSWORD = [System.Net.NetworkCredential]::new('', $sec).Password
node scripts/provision-user.mjs --email admin@ssrb.gov.in --role ADMIN --name "Exam Administrator" --phone 9848011002
Remove-Item Env:PROVISION_USER_PASSWORD
```

See [`docs/deployment.md`](docs/deployment.md) for TLS reverse-proxy setup, full environment variable requirements, worker health checks, and rollback steps.

---

## Troubleshooting

- **Docker Desktop not responding or wrong container mode (Windows):** Open Docker Desktop, wait until it shows *Engine running*, and verify Linux containers mode (`docker info --format "{{.OSType}}"` must return `linux`).
- **PostgreSQL or MinIO init script fails with `\r` / `CRLF` errors:** Re-run `scripts/bootstrap-windows.ps1` (it automatically normalizes LF without BOM on `infra/postgres/init-schemas.sh`, `infra/minio/init-buckets.sh`, and `infra/postgres/grant-service-roles.sql`), and ensure `.gitattributes` is preserved.
- **Port already in use (`5432`, `6379`, `8080`, `5173`):** Stop conflicting local PostgreSQL/Redis/Vite processes or adjust `POSTGRES_PORT`, `GATEWAY_PORT`, or `WEB_PORT` in `.env` before running `docker compose up -d`.
- **Service stuck unhealthy or `pariksha-migrate` fails:** Inspect logs with `docker compose logs --tail=100 pariksha-migrate` or `docker compose logs --tail=100 gateway`. If `.env` DB passwords changed after initial volume creation, either restore the original `.env` passwords or run an intentional clean reset (`powershell -ExecutionPolicy Bypass -File scripts/bootstrap-windows.ps1 -Reset`).
- **`POST /api/auth/demo-login` or `PUT /sim/admin/faults` returns HTTP `403`:** Expected behavior when `NODE_ENV=production`. Use `NODE_ENV=development` for local assessment demos, or provision production accounts safely with `node scripts/provision-user.mjs`.
- **Preserving local data:** Always stop with `docker compose down` (preserves `pg_data`, `redis_data`, `minio_data`). Only pass `-v` / `-Reset` when you intentionally want to wipe all volumes.

---

## Documentation Index

| Document | Contents |
|---|---|
| [`docs/ANTIGRAVITY_HANDOFF.md`](docs/ANTIGRAVITY_HANDOFF.md) | Complete continuation handoff guide for Antigravity: repo map, verified vs pending checks, invariants, edge-case scenarios, and exact Windows resume order |
| [`docs/deployment.md`](docs/deployment.md) | Production deployment guide: infrastructure, secrets/CORS validation, migrations, worker health checks, safe account provisioning, and rollback |
| [`docs/solution.md`](docs/solution.md) | Derived requirements, stakeholder conflict resolutions, architecture diagram, ADRs, Scenarios 1–18 verification matrix, AI usage & verification, and known limitations |
| [`docs/events.md`](docs/events.md) | Event envelope, transactional outbox, Redis Streams, `job_dispatches`, BullMQ queues, v1→v2 upcaster, and Department webhook HMAC verification code |
| [`docs/openapi.yaml`](docs/openapi.yaml) | Complete OpenAPI 3.1 API Gateway specification covering all public, candidate, staff, admin, and department endpoints |
| [`docs/operations.md`](docs/operations.md) | Peak-day scaling math (9L admit cards / 48h, 20L lookups / hr, 9L notifications / 30m), crash recovery, integrity SQL checks, alerts, and monthly cloud cost estimate |
| [`docs/walkthrough-script.md`](docs/walkthrough-script.md) | Concise 3-minute PDF Page 10 walkthrough script (architecture, 1 candidate through events/queues, live worker `SIGKILL` drill) + route appendix |
| [`docs/submission-checklist.md`](docs/submission-checklist.md) | Complete assessment requirement-to-implementation matrix with honest verification status |
