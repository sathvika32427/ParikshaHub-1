# ParikshaHub

**A scalable, event-driven examination and recruitment management platform.**

ParikshaHub is designed for large-scale recruitment examinations, covering the applicant journey from registration and payment through seat allocation, admit-card generation, answer-sheet processing, result publication, and notifications.

The system uses independently managed services, durable event processing, idempotent workers, and recovery mechanisms to improve reliability across critical examination workflows.

---

## 🔗 Project Links

| Resource | Link |
|---|---|
| Live Deployment | https://parikshahub1-fop17dabz-sathvikas-projects-f29fa68e.vercel.app/ |
| GitHub Repository | https://github.com/sathvika32427/ParikshaHub-1 |
| Main Walkthrough Video | https://drive.google.com/file/d/1biC3xHliZZu9EYb76Bq9oxDxNtrpxw-G/view?usp=sharing |
| Detailed Feature Walkthrough | https://drive.google.com/file/d/1rLngvD_UHRWcCpFIhZL3y1nmeaHiE2-s/view?usp=sharing |

**Main walkthrough:** Demonstrates the overall architecture, major workflows, reliability mechanisms, and recovery behavior.

**Detailed feature walkthrough:** Provides a longer demonstration of the platform's individual features and workflows.

---

## 1. Problem Overview

ParikshaHub is designed around a fictional state recruitment board with the following requirements:

- 900,000 applicants.
- 3,200 available posts.
- 450 examination centres.
- 30 districts.
- 3 shifts across 2 examination days.
- Approximately 200,000 scanned answer-sheet images per night.

At this scale, a failure in payment processing, allocation, scanning, scoring, or result publication can affect thousands of applicants.

The platform therefore focuses on:

- Reliable asynchronous processing.
- Idempotent event and job handling.
- Deterministic seat allocation.
- Crash recovery.
- Consistent result publication.
- Notification delivery and fallback.
- Auditable workflows.

## 2. Key Features

### Applicant and Payment Management
- Applicant registration and application workflows.
- Payment callback processing.
- Duplicate callback handling.
- Payment state reconciliation.

### Centre and Seat Allocation
- Deterministic centre and seat allocation.
- Accessibility-first allocation.
- Capacity validation.
- Centre cancellation handling.
- Admit-card generation and reissue workflows.

### Scanning and Scoring
- Answer-sheet scanning workflows.
- Resumable processing.
- Unreadable-sheet handling.
- Answer-key evaluation.
- Objection and re-evaluation workflows.

### Results Management
- Controlled result publication.
- Scheduled publication.
- Result correction workflows.
- Merit-list generation.
- Historical event-based reconstruction.

### Notifications
- SMS and WhatsApp notification workflows.
- Provider fallback handling.
- Delivery status tracking.
- Idempotent notification processing.

### Operations and Reliability
- Independent background workers.
- Durable job dispatch.
- Event processing and recovery.
- Service health monitoring.
- Audit-friendly processing.

## 3. System Architecture

The platform follows a service-oriented architecture with separate service schemas and independently running workers.

```mermaid
flowchart TD
    A[React Frontend] --> B[API Gateway]
    B --> C[Application and Payment]
    B --> D[Allocation and Admit Card]
    B --> E[Scanning and Scoring]
    B --> F[Results]
    B --> G[Notifications]

    C --> H[(PostgreSQL)]
    D --> H
    E --> H
    F --> H
    G --> H

    C --> I[Outbox Events]
    D --> I
    E --> I
    F --> I
    G --> I

    I --> J[Redis Streams]
    J --> K[BullMQ Jobs]
    K --> L[Independent Workers]

    L --> H
    L --> M[MinIO Object Storage]
```

### Service Boundaries

| Service | Responsibility |
|---|---|
| Application & Payment | Registration and payment processing |
| Allocation & Admit Card | Centre allocation, seating, and admit cards |
| Scanning & Scoring | Answer-sheet processing and evaluation |
| Results | Result preparation, publication, and corrections |
| Notifications | SMS and WhatsApp delivery |

Each service maintains its own schema and processing responsibilities within the PostgreSQL deployment.

## 4. Reliability and Consistency

### Transactional Outbox

Domain changes and corresponding outbox records are written within the same database transaction.

A dispatcher uses row locking with `SKIP LOCKED` to safely process pending dispatch records.

This reduces the risk of losing events between database commits and asynchronous job enqueueing.

### Idempotent Processing

Workers use deterministic job identifiers and processed-event tracking to prevent duplicate execution from producing duplicate business effects.

### Crash Recovery

Durable job-dispatch records allow pending work to be recovered after worker interruption.

### Deterministic Allocation

Allocation follows a two-pass strategy:

1. Accessible-seat requirements are handled first.
2. Remaining applicants are allocated through general capacity.

Stable ordering and capacity validation make allocation reproducible.

### Result Publication

The result lifecycle follows:

`DRAFT → PREPARED → SCHEDULED → PUBLISHED`

Scheduling a result does not itself send publication notifications. The activation process performs the controlled transition to `PUBLISHED`.

### Notification Reliability

Notification processing includes SMS rate limiting, WhatsApp fallback, and provider idempotency to reduce duplicate delivery effects.

### Event Archival

The archive process uses sequential Redis Stream consumption and database checkpoints. Acknowledgement occurs after the corresponding archive transaction.

## 5. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, TypeScript |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Event Streaming | Redis Streams |
| Job Processing | BullMQ |
| Object Storage | MinIO / S3-compatible storage |
| Infrastructure | Docker, Docker Compose |
| API Layer | API Gateway |
| Authentication | JWT and role-based access control |

## 6. Running the Project Locally

### Prerequisites

- Node.js
- Docker Desktop
- Docker Compose
- Git

### Clone the Repository

```bash
git clone https://github.com/sathvika32427/ParikshaHub-1.git
cd ParikshaHub-1
```

### Configure Environment

Create the required environment configuration using the variables documented by the project.

Do not commit `.env` files, credentials, API keys, or production secrets.

### Start the Docker Environment

```bash
docker compose up --build -d
```

Check running containers:

```bash
docker compose ps
```

Check service logs:

```bash
docker compose logs -f
```

The exact service configuration and environment requirements are defined in the repository's Docker Compose files.

## 7. Assessment Scenario Coverage

The implementation was developed against 18 assessment scenarios.

| # | Scenario | Main Engineering Concern |
|---|---|---|
| 1 | Duplicate and late payment callbacks | Idempotency and payment reconciliation |
| 2 | Deterministic capacity and accessibility allocation | Allocation consistency |
| 3 | Examination centre cancellation | Reallocation and capacity handling |
| 4 | Allocation worker crash and recovery | Durable job processing |
| 5 | Photo reissue priority | Workflow prioritization |
| 6 | Downloads during generation | Generation and download consistency |
| 7 | Resumable scanning | Checkpoint-based processing |
| 8 | Unreadable answer sheets | Exception and manual-review handling |
| 9 | Objections and refunds | Exactly-once business effects |
| 10 | Revised answer key and rescoring | Re-evaluation |
| 11 | Rescoring crash and recovery | Worker recovery |
| 12 | Exact-minute result publication | Controlled state transition |
| 13 | SMS fallback | Notification reliability |
| 14 | Post-publication correction and department endpoint failure | Retry and correction handling |
| 15 | Offline attendance | Offline workflow support |
| 16 | Corrupt image processing | Invalid-input handling |
| 17 | Event v1/v2 coexistence | Event version compatibility |
| 18 | Merit-list rebuild from event history | Historical reconstruction |

Scenario coverage includes implementation, automated tests, and selected live demonstrations. Not every scenario was demonstrated through a full production-scale simulation.

## 8. Testing and Verification

Verification included:

- Backend service checks.
- Worker processing and recovery checks.
- API Gateway and frontend integration checks.
- Database and event-processing checks.
- Payment callback validation.
- Allocation and capacity invariants.
- Result publication workflow checks.
- Docker service health verification.
- Selected worker interruption and recovery demonstrations.

The repository contains the implementation and supporting test assets.

## 9. Known Limitations

The project is an assessment implementation and does not claim to have been load-tested at the full target scale of 900,000 applicants.

Known limitations include:

- The demonstration dataset is smaller than the target production workload.
- Concurrent download traffic has not been fully load-tested at assessment scale.
- The unreadable-sheet manual-review workflow is not fully verified end to end.
- The live worker-kill recovery demonstration was performed on the allocation/admit-card worker, not the scanning/scoring worker.
- Department endpoint outage retries have automated test coverage but were not demonstrated through a complete live outage simulation.
- Event-version compatibility has upcaster tests, but a live Redis v1/v2 event injection demonstration was not performed.
- Duplicate-capture refund handling does not yet have a separate durable retry mechanism for simulator failures.

These limitations are documented rather than presented as completed production guarantees.

## 10. Submission Videos

### Main Walkthrough

https://drive.google.com/file/d/1biC3xHliZZu9EYb76Bq9oxDxNtrpxw-G/view?usp=sharing

### Detailed Feature Walkthrough

https://drive.google.com/file/d/1rLngvD_UHRWcCpFIhZL3y1nmeaHiE2-s/view?usp=sharing

Both videos are provided as supplementary demonstrations of the implementation.

---

## 11. Future Improvements

- Load testing with assessment-scale datasets.
- Expanded end-to-end testing for all 18 scenarios.
- Durable retry and reconciliation mechanisms for external-provider failures.
- More extensive worker-failure simulations.
- Production monitoring, alerting, and observability.
- Further performance optimization for high-volume result and document access.

---

## 12. Project Links

- **GitHub:** https://github.com/sathvika32427/ParikshaHub-1
- **Live Deployment:** https://parikshahub1-fop17dabz-sathvikas-projects-f29fa68e.vercel.app/
- **Main Walkthrough:** https://drive.google.com/file/d/1biC3xHliZZu9EYb76Bq9oxDxNtrpxw-G/view?usp=sharing
- **Detailed Walkthrough:** https://drive.google.com/file/d/1rLngvD_UHRWcCpFIhZL3y1nmeaHiE2-s/view?usp=sharing
