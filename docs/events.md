# ParikshaHub — Event & Queue Catalogue

## 1. Messaging Infrastructure

* **Domain Event Bus:** Redis Streams key `stream:domain-events` (`MAXLEN ~ 500000`)
* **Dead-Letter Stream:** Redis Streams key `stream:domain-events-dlq` (routed after `5` failed deliveries or malformed/un-upcastable envelopes)
* **Transactional Outbox:** Each service writes to `<schema>.outbox_events` inside its domain PostgreSQL transaction; `OutboxRelay` claims batches with `FOR UPDATE SKIP LOCKED` and publishes to Redis Streams.
* **Consumer Idempotency:** Each `RedisStreamConsumer` inserts `(event_id, consumer_group)` into `<schema>.processed_events` (`ON CONFLICT DO NOTHING`) inside the handler transaction before applying side effects.
* **Stalled Delivery Recovery:** `XAUTOCLAIM` reclaims unacknowledged pending messages idle `> DISPATCH_STALE_MS` (`15,000ms` default) after a worker crash (`SIGKILL`).
* **Durable Job Dispatch:** Each service inserts background job intents into `<schema>.job_dispatches` (`UNIQUE(job_id)`) inside the domain transaction; `JobDispatchRelay` enqueues onto BullMQ idempotently.

### Standard Event Envelope (`DomainEventEnvelopeSchema`)

```json
{
  "eventId": "0193a8b2-4c10-7def-9123-456789abcdef",
  "eventType": "AnswerKeyVersionPublished",
  "schemaVersion": 2,
  "aggregateType": "AnswerKey",
  "aggregateId": "1-v2",
  "aggregateSeq": 2,
  "correlationId": "corr-998811",
  "causationId": "evt-998800",
  "occurredAt": "2026-12-06T14:30:00.000Z",
  "payload": {}
}
```

### Schema Upcasting (`createParikshaUpcaster`)
* `AnswerKeyVersionPublished` **v1 → v2**: backfill `changedQuestions: []`, `droppedQuestions: []`, `multiCorrectQuestions: {}` when replaying or consuming historical v1 events so downstream consumers and archive replay always operate on a consistent v2 contract.

---

## 2. Active BullMQ Queues

| Queue Name | Owner Service | Concurrency / Rate Limit / Priority | Deterministic Job ID Pattern | Retry / DLQ Policy |
|---|---|---|---|---|
| `q.payment-reconcile` | `app-payment` | Concurrency `5`, exponential backoff polling | `pay-reconcile_<attemptId>` | 6 attempts, exponential backoff |
| `q.allocation` | `alloc-admit` | Serialized run (`1`) | `alloc_<runId>` | Idempotent rerun (`NO_OP_IDENTICAL`) |
| `q.admit-card` | `alloc-admit` | Priority `1` (photo update / centre cancel) vs `10` (bulk) | `admit_<applicantId>_v<ver>` | 5 attempts, resumable per version |
| `q.scan-ingest` / `q.scan-dlq` | `scan-score` | Corrupt images isolated to `corrupt_sheet_quarantine` | `scan_<sheetId>` | Unreadable routed to `manual_review_tasks` |
| `q.scoring` | `scan-score` | Chunked batches (`100` sheets/job) | `score_s<shift>_k<key>_c<chunk>` | Idempotent per `(sheet_id, answer_key_version_id)` |
| `q.results-build` | `results` | Concurrency `1` | `results-build_rev<rev>` | Completeness-gated snapshot |
| `q.notif-sms` | `notification` | Rate-limited `SMS_TPS_LIMIT` (`100/s`) | `notif-sms_<intentId>` | Receipt timeout (`120s`) → single WA fallback |
| `q.notif-whatsapp` | `notification` | Rate-limited `WA_TPS_LIMIT` (`450/s`) | `notif-wa_<intentId>` | Deduplicated `UNIQUE(intent_id, channel)` |
| `q.dept-webhook` | `notification` | 25 attempts, exponential backoff | `dept-wh_<deliveryId>` | Moves to `DLQ` after exhaustion; manual retry supported |

---

## 3. Wired Domain Event Contracts

| Event | Version | Producer | Active Consumer Groups | Key Payload Fields |
|---|---|---|---|---|
| `ApplicationSubmitted` | `v1` | `app-payment` | `cg:alloc-admit`, `cg:results`, `cg:notif`, `cg:event-archive` | `applicantId`, `fullName`, `dob`, `phone`, `examCycle`, `prefDistrict1..3`, `needsGroundFloor`, `needsScribe`, `feeWaiverEligible`, `deptPreferences`, `photoSha256`, `appliedAt` |
| `ExamFeePaid` | `v1` | `app-payment` | `cg:alloc-admit`, `cg:event-archive` | `obligationId`, `applicantId`, `examCycle`, `amountPaise`, `waived`, `gatewayTxnId` |
| `CandidatePhotoUpdated` | `v1` | `app-payment` | `cg:alloc-admit`, `cg:event-archive` | `applicantId`, `photoObjectKey`, `photoSha256` |
| `SeatAllocated` / `SeatReallocated` | `v1` | `alloc-admit` | `cg:scan-score`, `cg:notif`, `cg:event-archive` | `applicantId`, `centreId`, `centreCode`, `shiftId`, `seatNumber`, `isGroundFloor`, `hasScribe`, `reason` |
| `AdmitCardIssued` | `v1` | `alloc-admit` | `cg:notif`, `cg:event-archive` | `applicantId`, `admitCardId`, `versionNo`, `objectKey`, `priority` |
| `ObjectionResolved` | `v1` | `scan-score` | `cg:app-pay`, `cg:event-archive` | `objectionId`, `applicantId`, `shiftId`, `questionNo`, `keyVersionId`, `resolution` (`UPHELD`/`REJECTED`) |
| `AnswerKeyVersionPublished` | `v1` / `v2` | `scan-score` | `cg:scan-score`, `cg:event-archive` | `keyVersionId`, `shiftId`, `versionNo`, `stage`, `changedQuestions`, `droppedQuestions`, `multiCorrectQuestions` |
| `NormalisationComputed` | `v1` | `scan-score` | `cg:results`, `cg:event-archive` | `normalisationVersionId`, `versionNo`, `examCycle`, `isFinal`, `overallMean`, `overallSd`, `shiftStats`, `completeness`, `candidateScores[]` (including terminal dispositions) |
| `ResultScheduled` | `v1` | `results` | `cg:event-archive` | `revisionNumber`, `scheduledPublishedAt` (intentionally zero candidate notifications) |
| `ResultPublished` | `v1` | `results` | `cg:notif`, `cg:event-archive` | `revisionNumber`, `publishedAt`, `candidates[]`, `selectionsByDept` |
| `ResultRevisionPublished` | `v1` | `results` | `cg:notif`, `cg:event-archive` | `revisionNumber`, `previousRevision`, `reasonCode`, `explanation`, `publishedAt`, `affectedDepartments`, `candidates[]`, `selectionsByDept` (with `SELECTED` and `WITHDRAWN_REVISION`) |

---

## 4. Department Webhook Signing & Verification

Every outbound department webhook (`ResultPublished` / `ResultRevisionPublished`) includes:
* `X-Pariksha-Timestamp`: Unix epoch seconds string
* `X-Pariksha-Signature`: `sha256=<hex>` where `<hex> = HMAC-SHA256(DEPT_WEBHOOK_HMAC_SECRET, "${timestamp}.${rawBody}")`
* `X-Pariksha-Idempotency-Key`: deterministic key `dept_<departmentId>_<revisionNumber>_<sourceEventId>`

### Reference Department Receiver Verification (Node.js / TypeScript)

```ts
import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifyParikshaWebhook(
  rawBody: string,
  timestampHeader: string,
  signatureHeader: string,
  sharedSecret: string,
  maxSkewSeconds = 300,
): boolean {
  const ts = Number(timestampHeader);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > maxSkewSeconds) {
    return false;
  }
  const expected = `sha256=${createHmac('sha256', sharedSecret).update(`${ts}.${rawBody}`).digest('hex')}`;
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(signatureHeader, 'utf8');
  return a.length === b.length && timingSafeEqual(a, b);
}
```
