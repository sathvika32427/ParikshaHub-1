# ParikshaHub — Assessment Compliance Matrix

**Audit Date:** 2026-12-05  
**Overall Verified Compliance:** **29 / 32 requirements PASS (90.6%)** — **100% (29 / 29)** of technical/local-verifiable requirements **PASS**; **3** external submission deliverables (**BLOCKED** on external cloud VM/TLS, screen recording, and GitHub push).

---

## 1. Exact Assessment Scenarios (1–18)

| # | Scenario | Status | Verified Evidence |
|---|---|---|---|
| 1 | Applicant pays; gateway times out (504); webhook/reconcile settles atomically; duplicate callback safe | **PASS** | `tests/domain/payment-gateway.test.ts` (5/5), `scripts/scenario-runner.mjs --seed=20260402` |
| 2 | Deterministic two-pass accessible-first allocation; zero-mutation rerun (`NO_OP_IDENTICAL`) | **PASS** | `tests/domain/core-invariants.test.ts`, `tests/domain/fuzz-invariants.test.ts` (60 trials), `scenario-runner.mjs` |
| 3 | Emergency centre cancellation moves only displaced candidates; unaffected centres untouched | **PASS** | `tests/domain/fuzz-invariants.test.ts`, `scenario-runner.mjs` |
| 4 | Live `alloc-admit-worker` `SIGKILL` crash & restart with zero gaps / zero duplicate cards | **PASS** | `docker compose kill -s SIGKILL alloc-admit-worker` + PostgreSQL SQL audit (`15` active seats, `15` ready cards, `0` duplicates) |
| 5 | Candidate updates photo; Priority-1 reissue increments version and revokes old QR immediately | **PASS** | `tests/domain/notification-admit-refund.test.ts`, `scenario-runner.mjs` |
| 6 | Concurrent admit-card polling returns clean status (`409` while generating, no `5xx`) | **PASS** | `tests/domain/workflow-regressions.test.ts`, `scenario-runner.mjs`, Playwright `/candidate/admit-card` |
| 7 | Resumable chunked OMR upload survives disconnect and rejects duplicate batch checksums | **PASS** | `tests/domain/workflow-regressions.test.ts`, `scenario-runner.mjs` |
| 8 | Unreadable OMR sheets enter manual review queue without blocking provisional scoring | **PASS** | `tests/domain/workflow-regressions.test.ts`, `services/scan-score` |
| 9 | 12,000+ objections adjudicated; `UPHELD` triggers exactly-once ₹100 refund | **PASS** | `tests/domain/notification-admit-refund.test.ts`, `scenario-runner.mjs` |
| 10 | Revised answer key overrides/drops/+1/multi-correct & exact Page 3 `Decimal.js` z-score normalisation + diff | **PASS** | `tests/domain/core-invariants.test.ts`, `tests/domain/workflow-regressions.test.ts`, `scenario-runner.mjs` |
| 11 | Rescoring chunked idempotency & worker crash safety | **PASS** | `tests/infra/messaging-relays.test.ts`, `tests/domain/workflow-regressions.test.ts`, `scenario-runner.mjs` |
| 12 | Completeness gate, `SystemClock` publish gate (`403` pre-publish), peak lookups with `scan-score` stopped | **PASS** | `npm run load-test` (`0.00%` err, `400.4 req/s` @ c=150 with `scan-score-api` & `scan-score-worker` stopped) |
| 13 | Rate-limited SMS/WhatsApp fan-out + single SMS-to-WhatsApp fallback (`wa_fallback_<intentId>`) | **PASS** | `tests/domain/notification-admit-refund.test.ts` (3/3) |
| 14 | Department webhook outage retries (`q.dept-webhook`, HMAC-SHA256, `X-Pariksha-Idempotency-Key`) + `WITHDRAWN_REVISION` diff | **PASS** | `tests/domain/notification-admit-refund.test.ts`, `scenario-runner.mjs` |
| 15 | Out-of-order offline attendance (`ABSENT` flags sheet, `PRESENT` restores sheet) | **PASS** | `tests/domain/workflow-regressions.test.ts`, `scenario-runner.mjs` |
| 16 | Corrupt OMR image quarantined to `q.scan-dlq` without blocking sibling sheets | **PASS** | `scenario-runner.mjs`, `services/scan-score` |
| 17 | Event schema v1→v2 upcaster (`AnswerKeyVersionPublished`) coexistence | **PASS** | `tests/infra/unit-shared-core.test.ts` (8/8) + `scan-score`/`results` consumers |
| 18 | Delete merit/selections and deterministically rebuild identical checksum from `event_archive` | **PASS** | `tests/domain/workflow-regressions.test.ts`, `scenario-runner.mjs` |

---

## 2. Architecture, Security & Role Matrix

| Requirement | Status | Verified Evidence |
|---|---|---|
| 5 isolated PostgreSQL schemas & `svc_*` least-privilege roles (`PERMISSION DENIED` cross-schema) | **PASS** | `tests/infra/live-stack.test.ts` (5/5) |
| Redis 7 AOF + `noeviction`, Streams (`stream:domain-events`) + BullMQ (`q.*`) | **PASS** | `tests/infra/live-stack.test.ts`, `docker-compose.yml` |
| MinIO private object storage (3 buckets, `mc anonymous set none`) | **PASS** | `tests/infra/live-stack.test.ts`, `infra/minio/init-buckets.sh` |
| 7-Role + Public UI walkthrough, responsive desktop/mobile, zero page errors | **PASS** | `artifacts/verification/ROLE_VERIFICATION.md` (`8/8` roles, `8/8` responsive, 14 screenshots) |
| Security automation (no-JWT `401`, `x-auth-*` spoof `401`, cross-role `403`, cross-tenant `403`, PII-free roster, invalid QR `404`, prod `demo-login`/`faults` `403`) | **PASS** | `artifacts/verification/SECURITY_REPORT.md` (`8/8` probes + prod smoke test) |
| Production Compose stack (`docker-compose.prod.yml`) & `provision-user.mjs` | **PASS** | `16/16` containers healthy, `artifacts/verification/PRODUCTION_READINESS_REPORT.md` |

---

## 3. Documentation & External Submission Deliverables

| Deliverable | Status | Notes |
|---|---|---|
| Technical Docs (`README.md`, `solution.md`, `openapi.yaml`, `events.md`, `operations.md`, `deployment.md`, `walkthrough-script.md`, `ANTIGRAVITY_HANDOFF.md`) | **PASS** | All aligned with implementation and measured local metrics |
| Clean repo & lockfile (`package-lock.json`, `.gitignore` excludes `.env*` & `node_modules/`) | **PASS** | Verified; `.git` not initialized yet (no push performed per rules) |
| Public HTTPS live deployment URL | **BLOCKED** | Requires external Linux VM + DNS + TLS reverse proxy |
| ≤ 3-minute walkthrough video recording | **BLOCKED** | Requires external screen recording & shareable link |
| Public GitHub repository push | **BLOCKED** | Requires `git init`, commit, remote, and push after live URL/video are added |
