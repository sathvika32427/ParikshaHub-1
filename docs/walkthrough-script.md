# ParikshaHub — 3-Minute Walkthrough Video Script (PDF Page 10 Compliant)

> **Assessment Video Specification (Page 10):**
> *"Walkthrough video, 3 minutes or less: your architecture, one candidate from application to published result through your events and queues, then scenario 4 or 11 run live with a worker killed and the invariants holding. Not a tour of screens."*

> **Recording Prerequisites (Local Docker Stack — `NODE_ENV=development`):**
> Start via `powershell -ExecutionPolicy Bypass -File scripts/bootstrap-windows.ps1` (or `docker compose up --build -d && npm run prisma:migrate && npm run seed`), then keep two windows ready:
> 1. Browser open to `http://localhost:5173`
> 2. Terminal ready at repo root for `docker compose ps`, `docker compose kill -s SIGKILL`, and read-only PostgreSQL invariant SQL checks.

---

## 0:00 – 0:35 | Architecture, Isolated Schemas, Events & Queues
1. Show `docker compose ps` in terminal (5 APIs, 5 independent workers, API Gateway, PostgreSQL 16, Redis 7 AOF/`noeviction`, MinIO private buckets, Simulators, Web SPA).
2. Open **`/admin/system-health`** (signed in via **`/login`** as `admin@parikshahub.local`) and show Gateway `/health/ready` (`ok: true` across all 6 upstreams).
3. Explain the two-layer messaging design in 15 seconds:
   - Each service owns a single PostgreSQL schema + dedicated `svc_*` role and writes domain mutations + `outbox_events` + `job_dispatches` in one ACID transaction.
   - Cross-service domain facts flow on Redis Streams (`stream:domain-events`) with `processed_events` deduplication; intra-service work runs on BullMQ (`q.*`) with deterministic job IDs.

## 0:35 – 1:55 | One Candidate End-to-End Through Events & Queues
Follow **one single candidate** (`candidate@parikshahub.local`) from registration to published result and trace their events across services:
1. **Apply & Pay (`app-payment` → `ExamFeePaid`):**
   - On **`/candidate/apply`**, submit application (district preferences, accessibility flag, private MinIO photo) → creates `ApplicationSubmitted` in `app_payment_schema.outbox_events`.
   - On **`/candidate/payments`**, trigger a payment (optionally with timeout/duplicate callback) → settles `fee_obligations` atomically and emits `ExamFeePaid`.
2. **Allocate & Issue Card (`alloc-admit` → `SeatAllocated` → `q.admit-card` → `AdmitCardIssued`):**
   - On **`/admin/allocations`**, run deterministic two-pass allocation → `alloc-admit-worker` picks up `q.admit-card` (`admit_<applicantId>_v1`), renders PDF + HMAC-SHA256 QR to MinIO, and emits `AdmitCardIssued` → `notification-worker` enqueues `q.notif-whatsapp`.
   - On **`/candidate/admit-card`** and **`/verify-qr`**, show the generated PDF and active QR verification.
3. **Scan, Score & Normalise (`scan-score` → `NormalisationComputed`):**
   - On **`/scanner`**, upload the candidate's OMR sheet via resumable chunk upload (`q.scan-ingest`).
   - On **`/evaluator`**, publish answer key (`AnswerKeyVersionPublished` v2 → `q.scoring`), adjudicate an objection if filed on **`/candidate/objections`**, and compute exact Page 3 z-score normalisation (`NormalisationComputed`).
4. **Publish & Trace (`results` → `ResultPublished` → `notification`):**
   - On **`/admin/results`** & **`/admin/clock-faults`**, prepare completeness-gated merit, advance `SystemClock` past `scheduled_publish_at`, and publish → opens **`/`** (public merit) and **`/candidate/results`** (normalised score + mark-change diff) simultaneously while `notification-worker` fans out SMS/WhatsApp + HMAC-signed department webhooks (`q.dept-webhook`).
   - Copy the candidate's `x-correlation-id` into the **Event Archive Explorer** on **`/admin/clock-faults`** to show the ordered cross-service event chain from `event_archive`.

## 1:55 – 3:00 | Live Worker Crash Drill (Scenario 4 — Kill `alloc-admit-worker` Mid-Run)
*(Alternative: run the exact same drill on `scan-score-worker` during shift rescoring for Scenario 11.)*
1. Trigger bulk admit card regeneration from **`/admin/allocations`** (or `POST /api/admin/admit-cards/regenerate-all`).
2. Immediately kill the worker mid-flight in terminal:
   ```bash
   docker compose kill -s SIGKILL alloc-admit-worker
   docker compose ps alloc-admit-worker
   ```
3. Point out that pending work remains durable in `alloc_admit_schema.job_dispatches` and Redis BullMQ (`q.admit-card` AOF + `noeviction`) — API traffic and `/candidate/admit-card` status polling stay up without errors.
4. Restart the worker:
   ```bash
   docker compose start alloc-admit-worker
   ```
5. Watch the remaining jobs resume and finish cleanly via `JobDispatchRelay` + BullMQ stalled-job recovery.
6. Run the read-only invariant check in terminal to prove **zero gaps and zero duplicate active versions**:
   ```bash
   docker compose exec -T postgres psql -U pariksha_admin -d parikshahub -c "
     SELECT
       (SELECT COUNT(*) FROM alloc_admit_schema.seat_assignments WHERE status = 'ACTIVE') AS active_seats,
       (SELECT COUNT(*) FROM alloc_admit_schema.admit_cards WHERE status = 'READY') AS ready_cards,
       (SELECT COUNT(*) FROM (SELECT applicant_id FROM alloc_admit_schema.admit_cards GROUP BY applicant_id HAVING COUNT(*) > 1) dup) AS duplicate_cards;
   "
   ```
   Confirm `active_seats == ready_cards` and `duplicate_cards == 0`, then re-verify the candidate's QR token on **`/verify-qr`** (`200 valid`).

---

## Appendix: Verified Portal Routes (For Interactive Reviewer Exploration)
If a reviewer explores individual role workspaces after the video, all 17 implemented routes are:
- Public: `/`, `/login`, `/verify-qr`
- Candidate: `/candidate/apply`, `/candidate/payments`, `/candidate/admit-card`, `/candidate/objections`, `/candidate/results`
- Admin / Helpdesk: `/admin/centres`, `/admin/allocations`, `/admin/results`, `/admin/clock-faults`, `/admin/system-health`
- Staff Workspaces: `/scanner`, `/evaluator`, `/finance`, `/department`
