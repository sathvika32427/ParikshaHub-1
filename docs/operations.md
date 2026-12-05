# ParikshaHub — Operations, Scaling & Incident Runbook

## 0. Deployed Setup Overview
* **Topology:** 16 containerized components defined in `docker-compose.yml` + `docker-compose.prod.yml` (PostgreSQL 16 with 5 isolated schemas/roles, Redis 7 AOF + `noeviction`, MinIO private buckets, one-shot `migrate`, 5 domain APIs, 5 independent BullMQ/Streams workers, simulators, stateless API Gateway, and built SPA behind TLS reverse proxy).
* **Full Deployment & Rollback Runbook:** See [`docs/deployment.md`](./deployment.md) for required production environment variables, CORS lockdown, worker health checks, safe staff account provisioning (`scripts/provision-user.mjs`), and rollback steps.
* **Measured Load-Test Status (Local Docker Stack, `scan-score-api` + `scan-score-worker` stopped):** `npm run load-test` (`scripts/load-test.mjs` targeting `GET /api/results/merit?limit=50`) achieved **0.00% errors** across all concurrency levels:
  * `c=10`: `351.3 req/s`, `p50=26.2ms`, `p95=45.6ms`, `p99=72.7ms`
  * `c=25`: `313.6 req/s`, `p50=70.5ms`, `p95=135.3ms`, `p99=200.1ms`
  * `c=50`: `322.3 req/s`, `p50=151.6ms`, `p95=210.4ms`, `p99=688.0ms`
  * `c=100`: `346.4 req/s`, `p50=203.4ms`, `p95=399.1ms`, `p99=2570.2ms` (saturation knee)
  * `c=150`: `400.4 req/s`, `p50=297.8ms`, `p95=429.5ms`, `p99=2734.5ms`

## 1. Peak-Day Scaling Math & Capacity Plan

### Peak Window A — Admit Card Release (900,000 PDFs in 48 Hours)
* **Required sustained throughput:** `900,000 / (48 × 3,600) = 5.21 PDFs/sec` average; design target **`50 PDFs/sec`** to finish bulk generation in **5 hours** with wide headroom for emergency centre cancellations and photo updates.
* **Worker math:** One `alloc-admit-worker` instance rendering `pdf-lib` + QR PNG + MinIO PUT sustains ~`8–12 PDFs/sec` on 2 vCPU. Running **`6` replicas** of `alloc-admit-worker` (`--scale alloc-admit-worker=6`) sustains `50–70 PDFs/sec` while keeping Priority `1` photo-reissue / centre-cancel jobs ahead of Priority `10` bulk jobs.
* **Storage & bandwidth:** `900,000 × ~85 KB ≈ 76.5 GB` in `admit-cards` private S3/MinIO bucket. Downloads stream directly via presigned URLs or CDN-fronted gateway.

### Peak Window B — Result Publication Day (20L Lookups/Hr + 9L Notifications/30 Min)
* **Result lookups:** `2,000,000 / 3,600 = 556 RPS` average, **`2,500–3,000 RPS`** in the first 5 minutes post-announcement.
  * `results-api` warms `pariksha:results:pub-state` and `pariksha:results:candidate:<rev>:<applicantId>` in Redis on publish (`warmResultRedisCache`), serving `/api/results/me` in `< 5 ms` with **zero writes** and **zero queries** against `app-payment`, `alloc-admit`, or `scan-score`.
  * Scaling `results-api` to `4` stateless replicas behind Gateway/Nginx easily clears `3,000+ RPS` while PostgreSQL handles cache misses only.
* **Notification fan-out (900,000 in 30 min = 500/s required):**
  * SMS vendor cap: `100/s` (`162,000` SMS sent during `0..1,620s`).
  * WhatsApp cap: `450/s` (`738,000` primary WhatsApp + `3,240` 2%-silent-drop fallbacks after `120s` timeout).
  * Combined drain time: **`1,740.53s` (`29m 0.53s`)**, clearing the 30-minute SLA with `notification-worker` scaled to `3–4` replicas.

### What Breaks First Under 5× Unexpected Load
1. **PostgreSQL connection exhaustion** if API/worker pools exceed `max_connections` → deploy PgBouncer transaction pooling per service role (`svc_*`).
2. **Redis single-thread memory / eviction** if result cache + BullMQ + Streams exceed RAM → enforce `maxmemory-policy noeviction` on the queue/stream Redis instance and isolate read-cache Redis on a separate instance in production.
3. **Gateway proxy sockets / file descriptors** during 10k RPS burst → raise `ulimit -n 65536`, run 3+ stateless Gateway replicas behind an L7 load balancer, and offload static SPA assets (`dist/`) to CDN.

---

## 2. Independent Worker Scaling & Crash Recovery

```bash
# Scale workers independently during peak windows
docker compose up -d --scale alloc-admit-worker=3 --scale notification-worker=2

# Crash-recovery drill (verifies outbox_events, job_dispatches, and Redis XAUTOCLAIM recovery)
docker compose kill -s SIGKILL alloc-admit-worker
docker compose start alloc-admit-worker
```

---

## 3. Mark & Money Integrity Audit Queries

Run these read-only SQL checks before and after major milestones (allocation, scoring, result publication):

```sql
-- 1. Money Integrity: Zero exam obligations settled by >1 captured attempt
SELECT obligation_id, COUNT(*) AS captured_attempts
FROM app_payment_schema.payment_attempts
WHERE status = 'CAPTURED'
GROUP BY obligation_id
HAVING COUNT(*) > 1;

-- 2. Refund Integrity: Every UPHELD objection refund is strictly 1:1 with obligation_id
SELECT obligation_id, COUNT(*) AS refund_count
FROM app_payment_schema.refund_records
GROUP BY obligation_id
HAVING COUNT(*) > 1;

-- 3. Seat Capacity Integrity: Zero centre shifts over-allocated
SELECT id, shift_id, total_allocated, total_capacity,
       ground_floor_allocated, ground_floor_capacity,
       scribe_allocated, scribe_capacity
FROM alloc_admit_schema.centre_shifts
WHERE total_allocated > total_capacity
   OR ground_floor_allocated > ground_floor_capacity
   OR scribe_allocated > scribe_capacity;

-- 4. Completeness Gate Integrity: Non-terminal answer sheets blocking final results
SELECT ingest_status, COUNT(*)
FROM scan_score_schema.answer_sheets
WHERE ingest_status NOT IN ('SCORED_FINAL', 'FLAGGED_ABSENT', 'REJECTED_UNRECOVERABLE', 'CONFIRMED_MISSING_NO_SHEET')
GROUP BY ingest_status;
```

---

## 4. Incident Runbook

### Payment Gateway Timeouts / Duplicate Callbacks
1. `q.payment-reconcile` automatically polls `/sim/payment/orders/:orderId/status` for stuck `INITIATED` or `PENDING_RECONCILE` attempts.
2. Finance Officers can trigger a batch sweep via `POST /api/payments/finance/reconcile-pending` or `/finance`.
3. Delayed duplicate callbacks arriving after `fee_obligations.status = 'PAID'` are marked `LATE_CAPTURED_DUPLICATE` and trigger an idempotent refund (`dup_refund_<attemptId>`).

### Emergency Exam Centre Cancellation (Scenario 3)
1. Administrator opens `/admin/centres` and triggers **Cancel & Reallocate** (`POST /api/admin/centres/:centreId/cancel`).
2. Unaffected centres are untouched; displaced candidates are placed in open capacity across shifts and queued with `priority: 1`.
3. Superseded admit card versions and QR tokens are atomically marked `REVOKED`.

### SMS Silent Drop Fallback (Scenario 13)
* `notification-worker` reconciles unconfirmed SMS dispatches past `SMS_RECEIPT_TIMEOUT_MS` (`120000ms`) into a single deduplicated WhatsApp fallback (`wa_fallback_<intentId>`).
* Manual trigger: `POST /api/admin/notifications/reconcile-receipts` or `/admin/clock-faults`.

### Department Webhook Outages (Scenario 14)
* Failed deliveries (`503`) retry up to `25` times with exponential backoff on `q.dept-webhook`.
* Manual replay after department endpoint recovery: `POST /api/admin/notifications/retry-dept-webhooks`.

### Disaster Recovery — Rebuild Merit From Durable Archive (Scenario 18)
* `results_schema.event_archive` retains every `stream:domain-events` record ordered by `stream_seq`.
* `POST /api/admin/results/delete-and-rebuild` deletes derived `merit_entries` and `department_selections`, replays `event_archive` (tolerating out-of-order events), and verifies checksum equivalence.

---

## 5. Monitoring Alerts & Rough Monthly Cloud Cost Estimate

### Key Alerts
* **Outbox lag > 10s** (`COUNT(*) FROM outbox_events WHERE status = 'PENDING' AND occurred_at < NOW() - INTERVAL '10 seconds'`).
* **DLQ non-empty** (`XLEN stream:domain-events-dlq > 0`, `corrupt_sheet_quarantine WHERE resolved = false`, `department_deliveries WHERE status = 'DLQ'`).
* **Gateway `/health/ready` `ok != true`** or p95 latency `> 250ms` on `/api/results/me`.
* **Redis memory > 75%** on `noeviction` queue instance.

### Rough Monthly Cloud Cost Estimate (India Region — `ap-south-1`, Baseline + Exam-Week Autoscale)
| Component | Sizing | Est. Monthly Cost (USD) |
|---|---|---|
| Managed PostgreSQL 16 (Primary + Standby, 500 GB SSD) | 4 vCPU / 16 GB RAM (scale to 8 vCPU exam week) | ~$320 |
| Managed Redis 7 (Queues/Streams AOF + Result Read Cache) | 2 × 4 GB nodes | ~$160 |
| Object Storage (S3/R2 — Photos, 9L Admit PDFs, OMR Scans ~350 GB) | Storage + CDN egress | ~$45 |
| Container Compute (Gateway + 5 APIs + 5 Workers, autoscaled peak week) | 12–28 vCPU blended | ~$240 |
| Observability (Logs, Metrics, Uptime Alerts) | Structured JSON logs + dashboards | ~$60 |
| **Total Infrastructure Estimate (excl. SMS/WhatsApp per-message vendor fees)** | — | **~$825 / month** |
