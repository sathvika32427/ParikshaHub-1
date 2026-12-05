# ParikshaHub — Solution & Architecture Document

**Exam Cycle:** Saptagiri State Recruitment Board (`SSRB-2026`)
**Implementation Scope:** Complete 5-service event-driven platform + API Gateway + Fault Simulators + Multi-role React Portal.

---

## 1. Derived Requirements & Stakeholder Conflict Resolutions

| Stakeholder Tension | Resolution Implemented in ParikshaHub |
|---|---|
| **9L result notifications in 30 min (500/s) vs. SMS vendor hard cap (100/s)** | Dual-channel fan-out: `notification` dispatches up to `100/s` via SMS (`q.notif-sms`) and `450/s` via WhatsApp (`q.notif-whatsapp`) for opted-in candidates, plus automatic single WhatsApp fallback after `SMS_RECEIPT_TIMEOUT_MS` (`120s`) when an SMS silently drops without receipt. Combined sustained rate (`550/s`) completes 900,000 deliveries in `~29m 01s`. |
| **Exam Controller ("publish at 14:00 sharp") vs. Evaluation Lead ("never leak partial results")** | Atomic `DRAFT -> PREPARED -> SCHEDULED -> PUBLISHED` state machine in `results_schema`. `PREPARED` enforces an explicit completeness gate (every candidate must hold a terminal disposition: `SCORED_FINAL`, `FLAGGED_ABSENT`, `REJECTED_UNRECOVERABLE`, or `CONFIRMED_MISSING_NO_SHEET`). Both `/api/results/me` and `/api/results/merit` check `SystemClock.now() >= published_at` before serving data. |
| **Finance ("zero double charges or double refunds") vs. Candidate UX ("payment timed out at gateway")** | Payment initiation uses `UNIQUE(idempotency_key)` + `SELECT ... FOR UPDATE` inside `app_payment_schema`. Timeouts enqueue `q.payment-reconcile` to poll gateway order status. Delayed callbacks on a second attempt after `fee_obligations.status = 'PAID'` mark `LATE_CAPTURED_DUPLICATE` and trigger an idempotent duplicate refund (`dup_refund_<attemptId>`). Upheld objection refunds lock `fee_obligations` and enforce `UNIQUE(obligation_id)` in `refund_records`. |
| **Scanning Hub ("operators need real IDs/centres") vs. Privacy ("no candidate PII outside registration/results")** | `alloc-admit` exposes a privacy-safe `GET /api/allocations/roster` returning only `(applicant_id, shift_id, centre_id, centre_code, seat_number)` with zero candidate name, email, phone, or DOB. |
| **Departments ("push selections + immediate revision diffs") vs. Unreliable Department Webhooks** | `results` computes explicit `SELECTED` and `WITHDRAWN_REVISION` diffs per revision and emits `ResultPublished` / `ResultRevisionPublished`. `notification` signs each payload with HMAC-SHA256 (`X-Pariksha-Timestamp`, `X-Pariksha-Signature`) and retries up to 25 times with exponential backoff on `q.dept-webhook`. |

---

## 2. Service & Worker Boundaries

```text
[React Web Portal :5173] ──► [API Gateway :8080 (JWT verify, anti-spoof, CORS, correlationId)]
                                   │
          ┌────────────────────────┼────────────────────────┬───────────────────────┐
          ▼                        ▼                        ▼                       ▼
 [app-payment :4001]      [alloc-admit :4002]      [scan-score :4003]       [results :4004]
  app_payment_schema       alloc_admit_schema       scan_score_schema        results_schema
  (svc_app_payment)        (svc_alloc_admit)        (svc_scan_score)         (svc_results)
          │                        │                        │                       │
          │                        │              [notification :4005]      [simulators :4006]
          │                        │               notification_schema       (pay/sms/wa/hub/dept)
          │                        │               (svc_notification)
          └────────────────────────┴────────────────────────┴───────────────────────┘
                                   │ Transactional OutboxRelay (FOR UPDATE SKIP LOCKED)
                                   ▼
                     Redis 7 (AOF + noeviction)
            ┌── stream:domain-events (Redis Streams) ──┐
            ▼                                          ▼
  [5 Service Stream Consumers]               [Results cg:event-archive]
   (processed_events idempotency)             (durable event replay log)
            │ JobDispatchRelay
            ▼
      BullMQ Queues (q.*) ──► [5 Independent Worker Containers] ◄──► [MinIO Private Buckets]
```

### Why These 5 Service Boundaries Exist
1. **`app-payment` (`app_payment_schema`)**: Owns candidate identity, applications, photos, `SystemClock`, `fee_obligations`, `payment_attempts`, and `refund_records`. Keeps financial locks local to one ACID database schema.
2. **`alloc-admit` (`alloc_admit_schema`)**: Owns centres, shift capacities, seat assignments, and admit card PDF/QR lifecycles. Isolates CPU-heavy PDF generation (`alloc-admit-worker`) from registration traffic.
3. **`scan-score` (`scan_score_schema`)**: Owns chunked OMR ingestion, corrupt quarantine, manual transcription, attendance reconciliation, versioned answer keys, objections, scoring, and multi-shift normalisation. Isolates bursty scanning and rescore compute from live candidate portals.
4. **`results` (`results_schema`)**: Owns read-optimized published merit projections, Redis-cached candidate lookups, department selections, revision diffs, and the durable `event_archive` for deterministic rebuilds. Scales horizontally for result-day 20L/hr read traffic without touching scoring or payment databases.
5. **`notification` (`notification_schema`)**: Owns rate-limited SMS/WhatsApp dispatch, 2-minute receipt reconciliation fallback, and department HMAC webhook delivery with independent retry queues.

---

## 3. Architectural Decision Records (ADRs)

* **ADR-001 — Separate Redis Streams vs. BullMQ + Durable `job_dispatches`:** Redis Streams (`stream:domain-events`) carries cross-service domain facts with consumer groups (`cg:*`) and `XAUTOCLAIM` stalled-message recovery. BullMQ executes intra-service async jobs. Every service writes domain mutations, `outbox_events`, `processed_events`, and `job_dispatches` inside the same PostgreSQL transaction so process crashes never drop events or queued work.
* **ADR-002 — PostgreSQL-Enforced Schema Isolation:** `init-schemas.sh` and `grant-service-roles.sql` create 5 schemas and 5 dedicated `svc_*` roles, revoking cross-schema privileges at the SQL engine level.
* **ADR-003 — Payment Reconciliation Inside `app-payment`:** Keeps `fee_obligations`, `payment_attempts`, and `refund_records` under single-transaction `SELECT ... FOR UPDATE` control.
* **ADR-004 — Deterministic Two-Pass Allocation:** Pass 1 allocates eligible accessibility-flagged candidates ordered by `(applied_at ASC, applicant_id ASC)` to ground-floor/scribe slots; Pass 2 allocates remaining eligible candidates, preferring upper-floor seat numbers first so ground-floor reserve capacity is preserved. Partial unique indexes prevent double seats per applicant or duplicate active seats per shift.
* **ADR-005 — Exact Page 3 Normalisation Formula:** `round_2(((raw - shift_mean) / shift_sd) * overall_sd + overall_mean)` computed with `Decimal.js` half-up rounding, guarding `shift_sd == 0` to `round_2(overall_mean)`.
* **ADR-006 — Answer Key Lineage & Mark-Change Diff:** Every answer key revision (`PROVISIONAL` → `REVISED` → `FINAL`) persists modified `key_items_json` (answer overrides, dropped `+1`, multi-correct) and creates new `sheet_evaluations` rows rather than overwriting prior evaluations, enabling question-level `markChangeDiff` explanations on `/candidate/results`.

---

## 4. Assessment Scenarios Verification Matrix (Exact PDF Numbering: Scenarios 1–18)

> **Honest Status Legend:**
> - **Implemented (Offline Verified; Live Stack Pending):** Domain logic, DB constraints, and offline Vitest tests pass; live Docker Compose execution (`npm run scenario` / `npm run test:infra`) must be run on a Docker host.
> - **Partially Verified (Live Drill / Runner Extension Needed):** Core architecture and domain code exist, but either live worker `SIGKILL` crash execution, peak load verification, or an automated step inside `scripts/scenario-runner.mjs` is not yet exercised end-to-end.

| PDF # | Original Assessment Scenario | Implementation & Key Files | Automated Offline Verification | Live Verification & Remaining Limitations |
|---|---|---|---|---|
| **1** | Applicant pays; gateway times out, then sends success callback twice, one an hour late | `services/app-payment/src/domain/paymentCore.ts` (`UNIQUE(idempotency_key)`, `reconcilePaymentAttempt`, `LATE_CAPTURED_DUPLICATE` auto-refund) | **Pass** (`payment-gateway.test.ts`, `workflow-regressions.test.ts`) | Covered in `scripts/scenario-runner.mjs` (`Scenario 1`); live Docker run pending. Duplicate-capture auto-refund fires inline rather than via a durable retry table if gateway is down at capture time. |
| **2** | Allocation runs for 9L applicants; no centre overfilled, accessibility met, rerun identical | `services/alloc-admit/src/domain/allocator.ts` (two-pass accessible-first deterministic allocation, DB `CHECK` & partial unique indexes, `NO_OP_IDENTICAL`) | **Pass** (`core-invariants.test.ts`, `fuzz-invariants.test.ts` — 60 trials) | Covered in `scripts/scenario-runner.mjs` (`Scenario 2`); live Docker run pending. Seeded demo dataset is scaled down (12 candidates, 5 centres, 2 shifts) for fast local boot. |
| **3** | Centre with 900 candidates cancels 3 days before exam; moved without disturbing others, cards reissued, old cards invalid, each notified once | `services/alloc-admit/src/domain/allocator.ts` (`cancelCentreAndReallocate`), `admitCards.ts` (QR `REVOKED`), `notificationEngine.ts` (`UNIQUE(applicant_id, source_event_id)`) | **Pass** (`fuzz-invariants.test.ts`, `core-invariants.test.ts`, `notification-admit-refund.test.ts`) | Covered in `scripts/scenario-runner.mjs` (`Scenario 3`); live Docker run pending. |
| **4** | Admit card generation for 9L runs in background; worker killed halfway, finishes with no gaps & no duplicates | `services/alloc-admit/src/worker.ts`, `packages/shared/src/messaging/jobDispatch.ts`, `admitCards.ts` (`deterministicJobId`, `admit_card_versions` uniqueness) | **Pass (relay/idempotency)** (`messaging-relays.test.ts`, `notification-admit-refund.test.ts`) | **Partial live automation:** `scripts/scenario-runner.mjs` verifies bulk generation completion, but does **not** issue `SIGKILL`; run manual crash drill (`docker compose kill -s SIGKILL alloc-admit-worker`) on Docker host. |
| **5** | Candidate updates photo after card generated; only their card regenerated & jumps ahead of bulk run | `services/app-payment/src/index.ts` (`PUT /api/applications/me/photo`), `services/alloc-admit/src/worker.ts` (`priority: 1` vs `10`, version bump & v1 revoke) | **Pass** (`notification-admit-refund.test.ts`, `core-invariants.test.ts`) | Covered in `scripts/scenario-runner.mjs` (`Scenario 5`); live Docker run pending. |
| **6** | Thousands try to download admit cards while generation is still running; they see where theirs is and nothing falls over | `services/alloc-admit/src/index.ts` (`GET /api/admit-cards/me` returns live `PENDING`/`GENERATING`/`READY` status; `GET /api/admit-cards/me/pdf` returns `409` while generating) | Code & typecheck verified | **Partial verification:** Status/409 contract is implemented, but neither `scenario-runner.mjs` nor `load-test.mjs` runs a concurrent download storm during active bulk generation. |
| **7** | Hub's upload breaks halfway, then resumes; another hub uploads same batch twice | `services/scan-score/src/domain/scanIngest.ts` (`scan_upload_sessions`, `UNIQUE(hub_id, batch_checksum)`) | **Pass** (`workflow-regressions.test.ts`) | Covered in `scripts/scenario-runner.mjs` (`Scenario 7`); live Docker run pending. |
| **8** | 3,000 sheets unreadable by machine → review queue for people; rest of scoring does not wait unless it must; decide when it must | `services/scan-score/src/domain/scanIngest.ts`, `index.ts` (`PENDING_MANUAL_REVIEW` → `manual_review_tasks`; provisional scoring proceeds, final publication completeness gate blocks until resolved) | Code & completeness logic verified | **Partial live automation:** Route `/api/scan/review-queue/:taskId/resolve` and UI `/scanner` work, but `scenario-runner.mjs` currently sets `omrConfidence: 0.99` on non-corrupt sheets and does not explicitly resolve a low-confidence sheet end-to-end. |
| **9** | 12,000 objections filed and paid for; upheld ones refunded exactly once | `services/scan-score/src/index.ts` (`ObjectionResolved`), `services/app-payment/src/domain/paymentCore.ts` (`UNIQUE(obligation_id)` on `refund_records`, `refund_obj_<id>`) | **Pass** (`notification-admit-refund.test.ts`) | Covered in `scripts/scenario-runner.mjs` (`Scenario 9`); live Docker run pending. |
| **10** | Revised key changes 3 answers and drops 1 question; every affected sheet rescored, normalisation recomputed, each candidate sees why marks changed | `services/scan-score/src/domain/scoringEngine.ts` (`answerOverrides`, `droppedQuestions`, `multiCorrectQuestions`, immutable `sheet_evaluations`, `markChangeDiff`) | **Pass** (`core-invariants.test.ts`, `workflow-regressions.test.ts`) | Covered in `scripts/scenario-runner.mjs` (`Scenario 10`); live Docker run pending. |
| **11** | Scoring worker crashes halfway through re-scoring 3L sheets | `services/scan-score/src/worker.ts` (`q.scoring` 100-sheet chunks, deterministic `score_s<shift>_k<key>_c<chunk>`, `ON CONFLICT DO NOTHING`, `job_dispatches` + `XAUTOCLAIM`) | **Pass (relay/idempotency)** (`messaging-relays.test.ts`, `workflow-regressions.test.ts`) | **Partial live automation:** Architecture is crash-safe and idempotent, but `scenario-runner.mjs` does **not** kill `scan-score-worker` mid-rescore; run `docker compose kill -s SIGKILL scan-score-worker` live to prove recovery. |
| **12** | Results go live at the announced minute, for everyone at once. Lookups keep working at peak even with scoring services stopped | `services/results/src/index.ts`, `resultsEngine.ts` (completeness gate + `SystemClock` gate returning `403` pre-publish, Redis-cached `results_schema` isolated from `scan-score`) | **Pass** (`workflow-regressions.test.ts`) | **Partial live automation:** Clock gate covered in `scenario-runner.mjs`; stopping `scan-score-api`/`scan-score-worker` while running `npm run load-test` must be verified on a live Docker host. |
| **13** | 9L SMS sent through vendor limited to 100/s that silently drops 2%; unreached candidates found and reached another way; no duplicates | `services/notification/src/worker.ts` (BullMQ limiter `SMS_TPS_LIMIT=100/s`, `WA_TPS_LIMIT=450/s`), `notificationEngine.ts` (`reconcileReceiptsAndFallback`, `UNIQUE(intent_id, channel)`) | **Pass** (`notification-admit-refund.test.ts`) | Covered at demo scale in `scenario-runner.mjs` (`/api/admin/notifications/reconcile-receipts`); live Docker run pending. |
| **14** | After publication, one shift's normalisation is wrong; corrected revision published, ranks change, every affected department notified, including one whose endpoint is down for a day | `services/results/src/domain/resultsEngine.ts` (`publishCorrectedRevision`, `WITHDRAWN_REVISION`), `services/notification/src/worker.ts` (`q.dept-webhook` 25 attempts, HMAC signing, `X-Pariksha-Idempotency-Key`) | **Pass** (`core-invariants.test.ts`, `notification-admit-refund.test.ts`) | **Partial live automation:** Revision + `WITHDRAWN_REVISION` verified in `scenario-runner.mjs`, but `scenario-runner.mjs` does not explicitly toggle `departmentEndpointDown: true` → fail → recover → assert delivery (exercised in `notification-admit-refund.test.ts` and `/admin/clock-faults`). |
| **15** | Attendance from a centre arrives hours late and out of order (centre offline); sheet uploaded for candidate marked absent is flagged, not scored | `services/scan-score/src/domain/scanIngest.ts` (`recordAttendanceBatch`: `ABSENT` flags `FLAGGED_ABSENT`; `PRESENT` restores `OMR_PARSED`/`RECEIVED`) | **Pass** (`workflow-regressions.test.ts`) | Covered in `scripts/scenario-runner.mjs` (`Scenario 15`); live Docker run pending. |
| **16** | Corrupt sheet image enters queue; does not block anything behind it, and someone is told | `services/scan-score/src/domain/scanIngest.ts` (isolated to `corrupt_sheet_quarantine` + `q.scan-dlq`, healthy sibling sheets proceed) | Code & schema verified | Covered in `scripts/scenario-runner.mjs` (`Scenario 16`, corrupt sheet #0 while sheets 1–3 parse); live Docker run pending. |
| **17** | One event type changes shape; services on old and new versions run side by side, nothing breaks | `packages/shared/src/events/upcaster.ts` (`createParikshaUpcaster` for `AnswerKeyVersionPublished` v1 → v2), wired in `services/scan-score/src/worker.ts` and `services/results/src/worker.ts` | **Pass** (`unit-shared-core.test.ts`) | **Partial live automation:** Unit-tested offline and wired into live consumers, but `scenario-runner.mjs` does not inject a raw v1 `AnswerKeyVersionPublished` payload alongside v2 on live Redis Streams. |
| **18** | Merit list is deleted; rebuilt from system's own history and matches published one exactly | `services/results/src/domain/resultsEngine.ts` (`deleteAndRebuildFromArchive` replaying `event_archive`, checksum equivalence) | **Pass** (`workflow-regressions.test.ts` out-of-order replay) | Covered in `scripts/scenario-runner.mjs` (`Scenario 18`); live Docker run pending. |

---

## 5. AI Tool Usage & How Output Was Verified

AI coding assistance was used iteratively during implementation, hardening, and compliance auditing for scaffolding boilerplate (Prisma schemas, Express route handlers, React role workspaces, Vitest test suites, Dockerfiles, and documentation drafts) and diagnosing dependency/runtime edge cases.

Every AI-assisted change was verified against concrete engineering checks rather than accepted on trust:
1. **Static & Schema Verification:** Verified all 5 Prisma schemas (`npm run prisma:validate`), TypeScript strict checking (`npx tsc --noEmit` across backend, shared package, and frontend), and Vite production bundle compilation (`npm run build`).
2. **Automated Domain, Security & Fuzz Tests (10 Offline Suites, 48 Tests):**
   - Payment timeout reconciliation, duplicate callback handling, and refund idempotency (`payment-gateway.test.ts`, `notification-admit-refund.test.ts`).
   - Deterministic two-pass allocation, accessibility guarantees, and 60-trial randomized fuzz invariant testing (`core-invariants.test.ts`, `fuzz-invariants.test.ts`).
   - Answer key revisions, Page 3 exact `Decimal.js` z-score normalisation, mark-change diff, resumable upload dedup, offline attendance reversal, and out-of-order archive replay (`workflow-regressions.test.ts`).
   - JWT anti-spoofing, RBAC enforcement across all 7 roles, CORS lockdown, production `demo-login`/`faults` disabling, and safe CLI provisioning (`security-rbac.test.ts`, `production-deployment.test.ts`).
   - Transactional outbox, durable `job_dispatches`, `XAUTOCLAIM` consumer recovery, v1→v2 event upcasting, and compose/env config parity (`messaging-relays.test.ts`, `unit-shared-core.test.ts`, `config-consistency.test.ts`).
3. **Manual Specification Audit:** Cross-checked all API routes against `docs/openapi.yaml`, all queue retry/consumer settings against `docs/events.md`, and all 18 scenarios + deliverable requirements directly against the 10-page assessment PDF.
4. **Honest Boundaries:** Where the cloud build container lacks Docker, PostgreSQL, Redis, and MinIO, live-stack checks (`prisma:migrate`, `seed`, `test:infra`, `scenario`, `load-test`, live `SIGKILL` worker recovery) are explicitly marked **pending local Docker execution** rather than claimed as passed.

---

## 6. Known Limitations & Next Hardening Steps

1. **Duplicate-Capture Auto-Refund Record Durability:** Duplicate late captures currently log `LATE_CAPTURED_DUPLICATE` on `payment_attempts` and fire an idempotent refund call (`dup_refund_<attemptId>`). Adding a dedicated `duplicate_refund_dispatches` table or relaxing `refund_records` uniqueness to `(obligation_id, attempt_id)` would add durable BullMQ retry if the payment simulator is temporarily offline at the exact moment of a duplicate capture.
2. **Demo Scale vs. Assessment Scale:** The schemas and algorithms support 3 shifts, 450 centres, and 40 departments (PDF pages 3–4), while `scripts/seed.mjs` provisions a fast local cohort (12 candidates, 5 centres across 2 shifts, 5 departments) so the local stack boots in seconds.
3. **External Provider Simulators:** Payment gateway, SMS/WhatsApp providers, scanning hub generator, and department webhook receivers run in `services/simulators` for reproducible local fault injection; production deployment swaps those URLs for live gateway/provider adapters with mTLS/webhook IP allowlists.
4. **Host Live-Stack Verification Required:** Because the sandbox environment has no Docker daemon, live end-to-end execution of `docker compose up --build -d`, `npm run prisma:migrate`, `npm run seed`, `npm run test:infra`, `npm run scenario`, `npm run load-test`, and live `SIGKILL` drills for Scenarios 4 and 11 must be executed on a Docker-enabled host before final submission.
