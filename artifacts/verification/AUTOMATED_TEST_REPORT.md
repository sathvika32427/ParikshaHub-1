# ParikshaHub — Automated Verification Report

**Generated:** 2026-12-05  
**Target Stack:** Web UI `http://localhost:5173` | API Gateway `http://localhost:8080`

## Summary Matrix

| Suite | Scope | Result | Notes |
|---|---|---|---|
| TypeScript (`npm run lint`) | Full codebase (`tsc --noEmit`) | **PASS** | 0 errors |
| Production Frontend Build (`npm run build`) | Vite 8.4.1 bundle | **PASS** | Built in 1.41s |
| Prisma Schema Validation (`npm run prisma:validate`) | 5 isolated schemas | **PASS (5/5)** | `app-payment`, `alloc-admit`, `scan-score`, `results`, `notification` |
| Domain Unit & Fuzz Tests (`npm run test:unit`) | 7 test files | **PASS (30/30)** | Payment idempotency, allocation, admit cards, scan/score, normalisation, RBAC, prod config |
| Infrastructure & Live-Stack Tests (`npm run test:infra`) | 4 test files | **PASS (23/23)** | Includes PostgreSQL cross-schema `PERMISSION DENIED`, Redis AOF/`noeviction`, MinIO private buckets, Outbox->Streams dedup, BullMQ recovery |
| E2E Scenario Runner (`npm run scenario -- --seed=20260402`) | 5 scenario groups (Scenarios 1–18) | **PASS (5/5)** | Payment 504 reconcile, 2-pass allocation, centre cancel, photo QR revocation, OMR chunks/DLQ, objections & ₹100 refund, z-score, clock gate, Rev 4, EventArchive rebuild |
| Load Test (`npm run load-test`, `scan-score` stopped) | Concurrency 10–150 on `/api/results/merit` | **PASS (0.00% err)** | Up to 400.4 req/s; p95 399.1ms at concurrency 100 |
| Live Worker Crash Drill (`SIGKILL` `alloc-admit-worker`) | Restart + SQL invariant audit | **PASS** | `15` active seats, `15` ready admit cards, `0` duplicate cards, `0` duplicate captures/refunds, `0` capacity overruns |
| Playwright Headless Chrome Walkthrough | Public + 7 Demo Roles + UI E2E | **PASS (8/8 roles, 8/8 responsive)** | 0 page errors, 0 unexpected network failures, 14 screenshots captured |
| Security Automation Suite | 8 live Gateway/RBAC/QR/PII probes | **PASS (8/8)** | All unauthorized, spoofed, cross-role, cross-tenant, and invalid QR probes rejected |
| Production Compose Smoke Test | `docker-compose.yml` + `docker-compose.prod.yml` | **PASS (16/16 healthy)** | `demo-login` & `PUT /sim/admin/faults` return `403`; `provision-user.mjs`, candidate apply/pay, and worker processing verified |

## Defects Found & Fixed During Automated Verification
1. **`tests/infra/live-stack.test.ts`:** Isolated BullMQ recovery test (`q.infra-probe-reconcile`) and Redis Streams outbox/dedup test (`stream:infra-probe-<uuid>`) so they do not collide with live `app-payment-worker` / historical `stream:domain-events` entries when the full stack is running.
2. **`apps/web/Dockerfile`:** Created missing Dockerfile (`EXPOSE 5173`, `npx vite --host 0.0.0.0 --port ${WEB_PORT:-5173} --strictPort`).
3. **`docker-compose.yml`:** Switched discontinued `minio/minio:latest` / `minio/mc:latest` images to `pgsty/minio:latest` / `pgsty/mc:latest`.
4. **`tests/infra/config-consistency.test.ts`:** Added Git Bash `sh.exe` fallback on Windows for `sh -n` validation of `infra/postgres/init-schemas.sh`.
