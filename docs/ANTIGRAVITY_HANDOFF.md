# ParikshaHub — Antigravity Continuation & Verification Handoff

**Last Audited:** December 5, 2026  
**Assessment Deadline:** December 6, 2026, 11:59 PM IST  
**Scope of This Handoff:** Code, Prisma schemas, Docker Compose manifests, offline tests, and documentation are complete and verified offline. Live Docker Compose runtime verification, load testing, worker crash drills, public deployment, 3-minute video recording, and GitHub push must be completed locally on Windows / Docker Desktop.

---

## 1. Current Architecture & Service Responsibilities

ParikshaHub implements a 5-service event-driven examination platform backed by PostgreSQL 16 (5 isolated schemas & 5 least-privilege `svc_*` roles), Redis 7 (`appendonly yes`, `maxmemory-policy noeviction`), and MinIO (3 private object buckets):

| Component | Port / Container | Schema / Store | Responsibility |
|---|---|---|---|
| **API Gateway** (`services/gateway`) | `:8080` (`gateway`) | Stateless | Verifies Bearer JWT, strips client-spoofed `x-auth-*` headers, enforces CORS (`APP_URL`-only in production), sets `X-Content-Type-Options`/`Referrer-Policy`, propagates `x-correlation-id`, proxies `/api/*` & `/sim/*`, exposes `/health/live` & `/health/ready`. |
| **App & Payment** (`services/app-payment`) | `:4001` (`app-payment-api`, `app-payment-worker`) | `app_payment_schema` (`svc_app_payment`), MinIO `candidate-photos` | Auth (`register`, `login`, dev-only `demo-login`), candidate applications & waivers, MinIO photo upload (`CandidatePhotoUpdated`), `SystemClock`, ₹500 exam & ₹100 objection fee obligations, idempotent payment attempts, timeout reconciliation (`q.payment-reconcile`, 6 attempts), duplicate-capture auto-refunds, exactly-once objection refunds. |
| **Allocation & Admit** (`services/alloc-admit`) | `:4002` (`alloc-admit-api`, `alloc-admit-worker`) | `alloc_admit_schema` (`svc_alloc_admit`), MinIO `admit-cards` | Examination centre/shift capacity CRUD, deterministic two-pass accessible-first seat allocation, emergency centre cancellation & reallocation, PII-free scanner roster (`/api/allocations/roster`), priority BullMQ admit-card PDF/QR generation (`q.admit-card`: priority `1` reissue vs `10` bulk), public HMAC + active-version QR verification. |
| **Scan & Score** (`services/scan-score`) | `:4003` (`scan-score-api`, `scan-score-worker`) | `scan_score_schema` (`svc_scan_score`), MinIO `answer-sheets` | Resumable chunked OMR upload (`scan_upload_sessions`, `UNIQUE(hub_id, batch_checksum)`), corrupt image DLQ quarantine (`q.scan-dlq`), low-confidence manual review transcription, late/out-of-order offline attendance reconciliation (`ABSENT` / `PRESENT`), versioned answer keys (`PROVISIONAL`/`REVISED`/`FINAL`, `AnswerKeyVersionPublished` v1→v2 upcaster), paid objections (`ObjectionResolved`), chunked idempotent scoring (`q.scoring`), exact Page 3 `Decimal.js` z-score normalisation, per-question `markChangeDiff`. |
| **Results & Archive** (`services/results`) | `:4004` (`results-api`, `results-worker`) | `results_schema` (`svc_results`), Redis read cache | Completeness-gated draft preparation, `SystemClock`-enforced scheduled publication (`403` pre-publish), Redis-cached merit & candidate lookups isolated from `scan-score`, numbered revisions with `WITHDRAWN_REVISION` department diffs, durable `event_archive` (`cg:event-archive`) supporting deterministic delete-and-rebuild & `correlationId` trace explorer. |
| **Notification** (`services/notification`) | `:4005` (`notification-api`, `notification-worker`) | `notification_schema` (`svc_notification`) | Deduplicated `notification_intents` (`UNIQUE(applicant_id, source_event_id)`), rate-limited BullMQ queues (`q.notif-sms` 100/s, `q.notif-whatsapp` 450/s), periodic receipt reconciliation polling SMS & WhatsApp with single fallback (`wa_fallback_<intentId>`), HMAC-SHA256 signed department webhooks (`q.dept-webhook`, 25 attempts, `X-Pariksha-Idempotency-Key`). |
| **Fault Simulators** (`services/simulators`) | `:4006` (`simulators`) | In-memory | Reproducible payment gateway (504 timeout / delayed duplicate webhook), SMS (2% silent drop), WhatsApp, scan-hub batch generator, and department webhook receiver (outage toggle). `GET /sim/admin/faults` requires `ADMIN`/`HELPDESK`; `PUT /sim/admin/faults` requires `ADMIN` and returns `403` in `NODE_ENV=production`. |
| **Web Portal** (`src/`) | `:5173` (`web`) | Browser (in-memory JWT) | React 19 + TypeScript + Tailwind v4 SPA covering all 17 routes across Public + 7 authenticated roles. |

---

## 2. Repository Structure (Key Files & Important Notes)

```text
.
├── .env.example                 # Canonical template (all 11 secret fields intentionally blank)
├── .gitattributes / .gitignore  # LF enforcement for .sh/.sql; excludes .env*, node_modules, dist
├── docker-compose.yml           # Full local stack (16 services/init/workers + 3 named volumes)
├── docker-compose.prod.yml      # Hardened production override (NODE_ENV=production, worker healthchecks, vite build/preview)
├── package.json / package-lock.json  # Canonical npm manifest & lockfile (esbuild@0.28.2, vite@8.4.1, prisma@6.16.2)
├── bun.lock                     # Legacy lockfile from initial template — npm/package-lock.json is canonical
├── index.html / vite.config.ts / tsconfig.json / vitest.config.ts
├── src/                         # REAL Frontend SPA source (17 routes, pages, AuthContext, api.ts)
├── apps/web/
│   ├── Dockerfile               # Builds root index.html + vite.config.ts + src/
│   └── src/App.tsx              # 1-line re-export shim to ../../../src/App.js (edit root src/, not apps/web/src/)
├── packages/shared/src/         # Shared clock, env validation, auth/scrypt, HMAC, events/upcaster, normalisation, outbox, jobDispatch, streamConsumer, BullMQ, MinIO
├── services/
│   ├── gateway/src/             # Express proxy + JWT/CORS/anti-spoof middleware
│   ├── simulators/src/          # Payment/SMS/WA/ScanHub/Dept webhook simulators
│   ├── app-payment/             # prisma/schema.prisma + migrations/0001_init + src/{index,worker,domain/paymentCore}.ts
│   ├── alloc-admit/             # prisma/schema.prisma + migrations/0001_init + src/{index,worker,domain/{allocator,admitCards}}.ts
│   ├── scan-score/              # prisma/schema.prisma + migrations/0001_init + src/{index,worker,domain/{scanIngest,scoringEngine}}.ts
│   ├── results/                 # prisma/schema.prisma + migrations/0001_init + src/{index,worker,domain/resultsEngine}.ts
│   └── notification/            # prisma/schema.prisma + migrations/0001_init + src/{index,worker,domain/notificationEngine}.ts
├── infra/
│   ├── docker/Dockerfile.service
│   ├── postgres/init-schemas.sh         # LF, no BOM — creates 5 schemas & 5 svc_* roles
│   ├── postgres/grant-service-roles.sql # LF, no BOM — revokes cross-schema access, grants least privilege
│   └── minio/init-buckets.sh            # LF, no BOM — creates 3 private buckets
├── scripts/
│   ├── bootstrap-windows.ps1    # Safe one-command Windows bootstrap (preserves .env & Docker volumes unless -Reset)
│   ├── prisma-all.mjs           # Runs prisma validate/generate across all 5 services
│   ├── migrate-and-grant.mjs    # Runs prisma migrate deploy + applies grant-service-roles.sql
│   ├── seed.mjs                 # Idempotently seeds 7 demo roles, 5 centres/10 shifts, 12 candidates
│   ├── provision-user.mjs       # Production-safe CLI for creating staff accounts (reads password from env/stdin only)
│   ├── scenario-runner.mjs      # Automated live-stack multi-scenario end-to-end runner
│   └── load-test.mjs            # Result-day concurrency benchmark targeting /api/results/merit
├── tests/
│   ├── domain/                  # 7 offline test suites (30 tests)
│   └── infra/                   # 3 offline suites (18 tests) + 1 live-stack suite (live-stack.test.ts)
└── docs/
    ├── ANTIGRAVITY_HANDOFF.md   # This document
    ├── solution.md              # Requirements, conflicts, architecture, ADRs, exact PDF Scenarios 1-18, AI verification
    ├── openapi.yaml             # OpenAPI 3.1 contract aligned to actual routes
    ├── events.md                # Streams, BullMQ queues, event contracts, webhook HMAC snippet
    ├── operations.md            # Peak scaling math, crash recovery, integrity SQL, alerts, cloud cost
    ├── deployment.md            # Production deployment, TLS, secrets, worker healthchecks, rollback
    ├── walkthrough-script.md    # PDF Page 10 <=3-minute walkthrough script + live SIGKILL drill
    └── submission-checklist.md  # Requirement-to-implementation compliance checklist
```

---

## 3. Implemented Features

- **Candidate Portal (`/candidate/apply`, `/candidate/payments`, `/candidate/admit-card`, `/candidate/objections`, `/candidate/results`):** Self-registration & login, 3 district preferences, ground-floor/scribe accessibility flags, fee waiver eligibility, MinIO photo upload & Priority-1 admit-card reissue, ₹500 fee initiation + timeout reconciliation + duplicate callback protection, PDF download & signed QR token, ₹100 objection filing, clock-gated results & per-question `markChangeDiff`, SMS/WhatsApp notification log.
- **Administrator Portal (`/admin/centres`, `/admin/allocations`, `/admin/results`, `/admin/clock-faults`, `/admin/system-health`):** Centre/shift CRUD, deterministic two-pass allocation & run history, emergency centre cancellation & minimal reallocation, bulk admit-card regeneration & summary, completeness-gated merit preparation, `SystemClock` scheduling & release, numbered revisions, `event_archive` delete-and-rebuild, SMS receipt reconciliation & dept webhook retry, fault toggles (dev-only), Gateway readiness & `x-correlation-id` trace explorer.
- **Scanning Operator (`/scanner`):** PII-free shift roster (`/api/allocations/roster`), resumable chunked OMR upload, duplicate batch rejection, unreadable sheet manual transcription queue, corrupt DLQ quarantine resolution, offline/delayed attendance sync.
- **Evaluator (`/evaluator`):** Provisional/Revised/Final answer key publishing (`answerOverrides`, `droppedQuestions`, `multiCorrectQuestions`), objection adjudication (`UPHELD` → ₹100 refund), shift scoring & exact Page 3 `Decimal.js` z-score normalisation with version history.
- **Finance Officer (`/finance`):** Obligation/attempt/refund overview, duplicate-capture anomaly visibility, batch reconciliation of stuck attempts.
- **Department Officer (`/department`):** Department-scoped `SELECTED` & `WITHDRAWN_REVISION` lists (strict cross-department `403` isolation), HMAC-signed webhook delivery status.
- **Public & Helpdesk (`/`, `/login`, `/verify-qr`):** Clock-gated public merit list, revision audit trail, public HMAC + active-version QR verification, Helpdesk read-only diagnostics.

---

## 4. Tests Already Passed Offline (Exact Scope)

Executed and verified clean with zero errors on Node `v22` / npm `10.9`:

| Check / Suite | Result | Exact Coverage |
|---|---|---|
| `npm run prisma:validate` | **PASS (5/5)** | Validates all 5 Prisma schemas (`app-payment`, `alloc-admit`, `scan-score`, `results`, `notification`). |
| `npm run lint` (`tsc --noEmit`) | **PASS (0 errors)** | Full TypeScript typecheck across `src/`, `services/`, `packages/shared/`, and `tests/`. |
| `npm run build` (`vite build`) | **PASS** | Compiles production frontend bundle to `dist/`. |
| `tests/domain/core-invariants.test.ts` | **PASS (5/5)** | Two-pass accessible-first allocation determinism, Page 3 `Decimal.js` normalisation, answer-key override/drop/multi-correct scoring, QR HMAC signing/tamper check, department webhook HMAC signing/verification. |
| `tests/domain/fuzz-invariants.test.ts` | **PASS (2/2)** | 60 randomized allocation & centre-cancellation fuzz trials verifying zero capacity overruns, accessibility guarantees, and zero disturbance to unaffected centres. |
| `tests/domain/payment-gateway.test.ts` | **PASS (5/5)** | Idempotent initiation, cross-obligation key rejection, gateway timeout reconciliation, duplicate webhook replay, late duplicate capture auto-refund. |
| `tests/domain/notification-admit-refund.test.ts` | **PASS (3/3)** | SMS + WhatsApp receipt polling & single fallback, photo-reissue version bump avoiding collision, 503 dept webhook retry + single attempt increment + `X-Pariksha-Idempotency-Key`, exactly-once objection refund. |
| `tests/domain/workflow-regressions.test.ts` | **PASS (5/5)** | Resumable upload dedup, offline `ABSENT`→`PRESENT` sheet restoration, mark-change diff across revisions, out-of-order archive replay, completeness gate logic. |
| `tests/domain/security-rbac.test.ts` | **PASS (5/5)** | Anti-spoof `x-auth-*` header stripping, role matrix enforcement across all 7 roles, cross-department `403` block, PII-free scanner roster, `scrypt` password hashing. |
| `tests/domain/production-deployment.test.ts` | **PASS (5/5)** | Production CORS lockdown to `APP_URL`, `docker-compose.prod.yml` structure & worker healthchecks, production `403` on `demo-login` & `PUT /sim/admin/faults`, `provision-user.mjs` validation, 17/17 walkthrough route parity. |
| `tests/infra/config-consistency.test.ts` | **PASS (6/6)** | `.env.example` blank secret hygiene, compose/service env consistency, LF line endings on `.sh`/`.sql`, `package.json` `esbuild`/`vite` compatibility. |
| `tests/infra/unit-shared-core.test.ts` | **PASS (8/8)** | `DomainEventEnvelope` validation, `AnswerKeyVersionPublished` v1→v2 upcaster, `SystemClock` real/frozen/offset modes, `deterministicJobId` formats. |
| `tests/infra/messaging-relays.test.ts` | **PASS (4/4)** | `OutboxRelay`, `JobDispatchRelay`, `RedisStreamConsumer` `processed_events` dedup & `XAUTOCLAIM` stale recovery. |

**Offline Totals:** `10/10` test files, **`48/48` tests passed**. Zero `TODO`/`FIXME` placeholders in code.

---

## 5. Tests & Checks Still Requiring Docker / Live Infrastructure

None of the following could execute in the cloud build container because Docker, PostgreSQL 16, Redis 7, and MinIO are unavailable there:

1. `scripts/bootstrap-windows.ps1` end-to-end execution on Windows + Docker Desktop.
2. `docker compose up --build -d` container image builds (`Dockerfile.service` + `apps/web/Dockerfile`) and health checks for all 16 services/workers.
3. `npm run prisma:migrate` (`migrate deploy` + `grant-service-roles.sql` on real PostgreSQL 16).
4. `npm run seed` (live seeding through Gateway into PostgreSQL + MinIO).
5. `npm run test:infra` — specifically `tests/infra/live-stack.test.ts` (proves SQL-enforced cross-schema `PERMISSION DENIED` across the 5 `svc_*` roles, Redis AOF/`noeviction`, MinIO private bucket policies, live BullMQ + Streams round-trip).
6. `npm run scenario -- --seed=20260401` (`scripts/scenario-runner.mjs` live multi-service execution).
7. `npm run load-test` (`scripts/load-test.mjs` peak read test, including with `scan-score-api` and `scan-score-worker` stopped).
8. Manual browser walkthrough across all 7 roles on `http://localhost:5173`.
9. Live worker crash drills (`docker compose kill -s SIGKILL alloc-admit-worker` and `scan-score-worker`).
10. Production Compose smoke test (`docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build -d`) and public deployment.

---

## 6. Known Limitations & Unresolved Defects

1. **Duplicate-Capture Auto-Refund Durability:** Late duplicate payment captures mark `LATE_CAPTURED_DUPLICATE` and call `/sim/payment/refunds` inline (`dup_refund_<attemptId>`). If the payment provider is unreachable at that exact millisecond, there is no separate durable retry queue for duplicate-capture refunds (normal upheld-objection refunds *are* durably queued via `ObjectionResolved`).
2. **Demo Scale vs. Assessment Scale:** Schemas and logic support 3 shifts, 450 centres, and 40 departments, while `scripts/seed.mjs` creates a fast demo cohort (12 candidates, 5 centres across 2 shifts, 5 departments).
3. **Partial Live Automation in `scripts/scenario-runner.mjs`:** While core code and offline unit tests exist, `scenario-runner.mjs` does **not** currently automate:
   - Live `SIGKILL` of `alloc-admit-worker` (Scenario 4) or `scan-score-worker` (Scenario 11)
   - Concurrent admit-card download storm during active bulk generation (Scenario 6)
   - Low-confidence unreadable sheet manual transcription resolve (Scenario 8 — runner uses `omrConfidence: 0.99`)
   - Stopping `scan-score` services during peak result lookups (Scenario 12)
   - Toggling `departmentEndpointDown: true` → failure → recovery → delivery check (Scenario 14)
   - Injecting a raw v1 `AnswerKeyVersionPublished` event alongside v2 on live Redis Streams (Scenario 17)
4. **External Submission Deliverables Pending:** Live public HTTPS deployment URL, ≤3-minute walkthrough video link, measured load-test metrics in `docs/operations.md`, and final GitHub push + incognito verification.

---

## 7. Exact Windows PowerShell Commands to Resume Verification

Run from the repository root in **PowerShell 5.1+ or 7+** with Docker Desktop running in **Linux containers mode**:

```powershell
# Step 1: Safe one-command bootstrap (preserves existing .env and Docker volumes)
powershell -ExecutionPolicy Bypass -File scripts/bootstrap-windows.ps1

# Step 2: Check all containers and Gateway upstream readiness
docker compose ps
Invoke-RestMethod http://localhost:8080/health/ready | ConvertTo-Json -Depth 4

# Step 3: Run live infrastructure & isolation tests + scenario suite (if -SkipTests was used)
npm run test:infra
npm run scenario -- --seed=20260401

# Step 4: Scenario 12 verification — peak merit lookups with scoring services stopped
docker compose stop scan-score-api scan-score-worker
npm run load-test
docker compose start scan-score-api scan-score-worker

# Step 5: Scenario 4 live worker crash drill (record for 3-minute walkthrough video)
docker compose kill -s SIGKILL alloc-admit-worker
docker compose start alloc-admit-worker
docker compose exec -T postgres psql -U pariksha_admin -d parikshahub -c "
  SELECT
    (SELECT COUNT(*) FROM alloc_admit_schema.seat_assignments WHERE status = 'ACTIVE') AS active_seats,
    (SELECT COUNT(*) FROM alloc_admit_schema.admit_cards WHERE status = 'READY') AS ready_cards,
    (SELECT COUNT(*) FROM (SELECT applicant_id FROM alloc_admit_schema.admit_cards GROUP BY applicant_id HAVING COUNT(*) > 1) d) AS dup_cards;
"

# Step 6: Run integrity audit SQL (zero rows expected for queries 1-3)
docker compose exec -T postgres psql -U pariksha_admin -d parikshahub -c "
  SELECT obligation_id, COUNT(*) FROM app_payment_schema.payment_attempts WHERE status = 'CAPTURED' GROUP BY obligation_id HAVING COUNT(*) > 1;
  SELECT obligation_id, COUNT(*) FROM app_payment_schema.refund_records GROUP BY obligation_id HAVING COUNT(*) > 1;
  SELECT id FROM alloc_admit_schema.centre_shifts WHERE total_allocated > total_capacity OR ground_floor_allocated > ground_floor_capacity OR scribe_allocated > scribe_capacity;
"

# Step 7: Safe shutdown (preserves PostgreSQL, Redis, MinIO volumes)
docker compose down
```

> **Note on PostgreSQL superuser:** `.env.example` and `bootstrap-windows.ps1` set `POSTGRES_USER=pariksha_admin` (use `pariksha_admin`, not `pariksha`, when running `psql` inside `pariksha-postgres`).

---

## 8. Critical Invariants That Must Not Regress

1. **Money & Refunds:** Never more than 1 `CAPTURED` attempt per settled `fee_obligations.id`; `UNIQUE(idempotency_key)` on `payment_attempts`; `UNIQUE(obligation_id)` on `refund_records` (exactly-once ₹100 upheld objection refund).
2. **Seat Capacity & Accessibility:** `total_allocated <= total_capacity`, `ground_floor_allocated <= ground_floor_capacity`, `scribe_allocated <= scribe_capacity`; accessible candidates placed first; identical deterministic reruns (`NO_OP_IDENTICAL`); centre cancellation moves **only** displaced candidates.
3. **Admit Cards & QR:** Photo/centre reissue gets BullMQ `priority: 1` ahead of bulk `priority: 10`; version strictly increments without collision (`GREATEST(active_version, max) + 1`); old QR tokens fail verification immediately (`REVOKED`).
4. **Scan Integrity:** Resumable chunked uploads deduplicated by `(hub_id, batch_checksum)`; corrupt images quarantined to `q.scan-dlq` without blocking healthy sibling sheets; `ABSENT` attendance flags uploaded sheets `FLAGGED_ABSENT` and `PRESENT` restores them.
5. **Scoring Lineage & Normalisation:** Immutable `answer_key_versions` & `sheet_evaluations`; exact Page 3 `Decimal.js` half-up z-score normalisation (`shift_sd == 0` → `round_2(overall_mean)`); candidate sees question-level `markChangeDiff`.
6. **Completeness & Clock Gate:** Final preparation blocks (`409`) if any sheet is non-terminal; `/api/results/me` and `/api/results/merit` enforce `SystemClock.now() >= scheduled_publish_at` (`403` prior).
7. **Notifications & Webhooks:** `UNIQUE(applicant_id, source_event_id)` on `notification_intents`, `UNIQUE(intent_id, channel)` on `channel_dispatches`; SMS silent drops fail over once to `wa_fallback_<intentId>`; department webhooks include `X-Pariksha-Timestamp`, `X-Pariksha-Signature`, and `X-Pariksha-Idempotency-Key`.
8. **Security & Privacy:** Gateway strips inbound `x-auth-*`; JWT kept in memory only (never `localStorage`); `/api/allocations/roster` returns zero PII; `demo-login` & `PUT /sim/admin/faults` return `403` in `NODE_ENV=production`; production CORS allows `APP_URL` only; 5 DB roles cannot query across schemas.
9. **Durable Replay:** Deleting derived merit/selection tables and running `POST /api/admin/results/delete-and-rebuild` reproduces an identical `merit_checksum` from `event_archive`.

---

## 9. Assessment Scenarios Requiring Special Attention

Focus live manual/Antigravity verification on these 7 scenarios where offline unit tests pass but live automation is partial:

- **Scenario 4 (`alloc-admit-worker` crash) & Scenario 11 (`scan-score-worker` crash):** Execute live `docker compose kill -s SIGKILL` mid-batch, restart the worker, and prove zero gaps and zero duplicate rows via SQL.
- **Scenario 6 (Concurrent admit-card downloads during generation):** Poll `/api/admit-cards/me` and `/api/admit-cards/me/pdf` while `alloc-admit-worker` is mid-run; confirm live status display + clean `409` (no `5xx`).
- **Scenario 8 (Unreadable OMR manual review):** Upload a sheet with low `omrConfidence` via `/scanner`, verify provisional scoring runs for healthy sheets while final result preparation is blocked until `/api/scan/review-queue/:taskId/resolve` completes.
- **Scenario 12 (Peak result lookups with scoring stopped):** Stop `scan-score-api` and `scan-score-worker`, advance `SystemClock` past publish time, run `npm run load-test`, and record p50/p95/RPS in `docs/operations.md`.
- **Scenario 14 (Department webhook down for a day):** Toggle `departmentEndpointDown: true` in `/admin/clock-faults`, publish a corrected revision (`Rev 2`), observe `RETRYING` status in `/department` / `/api/admin/notifications/stats`, toggle back to `false`, trigger retry, and verify `DELIVERED` + `WITHDRAWN_REVISION`.
- **Scenario 17 (Event schema v1/v2 coexistence):** Verified offline in `unit-shared-core.test.ts` and wired in `scan-score`/`results` workers; if desired, inject a raw v1 `AnswerKeyVersionPublished` message into `stream:domain-events` via `redis-cli XADD` and confirm clean upcast & consumption with zero DLQ entries.

---

## 10. Recommended Verification Order in Antigravity

1. **Download & Open Repo Locally** (preserve existing `.env` if you already created one; never commit it).
2. **Run Offline Sanity Check:** `npm run prisma:validate && npm run lint && npm run test:unit`.
3. **Run Safe Windows Bootstrap:** `powershell -ExecutionPolicy Bypass -File scripts/bootstrap-windows.ps1` (verifies Docker build, migrations, grants, seed, `test:infra`, and `scenario`).
4. **Verify Special-Attention Live Scenarios:** Run Scenarios 4, 8, 11, 12 (`load-test` with `scan-score` stopped), and 14 live; record measured load-test metrics in `docs/operations.md`.
5. **Manual Browser Smoke Pass:** Walk through `/`, `/login`, `/verify-qr`, Candidate, Admin, Scanner, Evaluator, Finance, and Department flows on `http://localhost:5173`.
6. **Production Deploy:** Deploy using `docker-compose.yml` + `docker-compose.prod.yml` + `docs/deployment.md`, provision all 7 role accounts via `scripts/provision-user.mjs`, confirm `demo-login` returns `403`, and paste the live HTTPS URL into `README.md`.
7. **Record ≤ 3-Minute Walkthrough Video:** Follow `docs/walkthrough-script.md` (architecture → 1 candidate through events/queues + `x-correlation-id` trace → live `SIGKILL` drill), verify link sharing, and paste link into `README.md`.
8. **Final Git Push & Incognito Audit:** Verify `git status` excludes `.env`, commit & push to `main`, and open the GitHub repo, live URL, and video link in an incognito browser before **December 6, 2026, 11:59 PM IST**.
