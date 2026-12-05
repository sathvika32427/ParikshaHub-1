-- CreateSchema

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('CANDIDATE', 'ADMIN', 'EXPERT', 'SCANNER_OP', 'HELPDESK', 'DEPARTMENT');

-- CreateEnum
CREATE TYPE "ApplicationStatus" AS ENUM ('DRAFT', 'SUBMITTED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "ObligationType" AS ENUM ('EXAM_FEE', 'OBJECTION_FEE');

-- CreateEnum
CREATE TYPE "ObligationStatus" AS ENUM ('WAIVED', 'PENDING', 'PAID', 'REFUND_PENDING', 'REFUNDED');

-- CreateEnum
CREATE TYPE "AttemptStatus" AS ENUM ('INITIATED', 'PENDING_RECONCILE', 'CAPTURED', 'FAILED', 'LATE_CAPTURED_DUPLICATE');

-- CreateEnum
CREATE TYPE "RefundStatus" AS ENUM ('PENDING', 'COMPLETED', 'FAILED');

-- CreateEnum
CREATE TYPE "ClockMode" AS ENUM ('REAL', 'VIRTUAL');

-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('PENDING', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "JobDispatchStatus" AS ENUM ('PENDING', 'ENQUEUED', 'COMPLETED', 'FAILED');

-- CreateTable
CREATE TABLE "applicants" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "full_name" TEXT NOT NULL,
    "dob" DATE NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'CANDIDATE',
    "password_hash" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "applicants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "applications" (
    "id" UUID NOT NULL,
    "applicant_id" UUID NOT NULL,
    "exam_cycle" TEXT NOT NULL,
    "pref_district_1" TEXT NOT NULL,
    "pref_district_2" TEXT NOT NULL,
    "pref_district_3" TEXT NOT NULL,
    "needs_ground_floor" BOOLEAN NOT NULL DEFAULT false,
    "needs_scribe" BOOLEAN NOT NULL DEFAULT false,
    "fee_waiver_eligible" BOOLEAN NOT NULL DEFAULT false,
    "photo_object_key" TEXT,
    "photo_sha256" TEXT,
    "dept_preferences" JSONB NOT NULL DEFAULT '[]',
    "status" "ApplicationStatus" NOT NULL DEFAULT 'SUBMITTED',
    "applied_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "applications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fee_obligations" (
    "id" UUID NOT NULL,
    "applicant_id" UUID NOT NULL,
    "obligation_type" "ObligationType" NOT NULL,
    "reference_id" TEXT NOT NULL,
    "amount_paise" INTEGER NOT NULL,
    "status" "ObligationStatus" NOT NULL DEFAULT 'PENDING',
    "settled_attempt_id" UUID,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "fee_obligations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment_attempts" (
    "id" UUID NOT NULL,
    "obligation_id" UUID NOT NULL,
    "idempotency_key" TEXT NOT NULL,
    "gateway_order_id" TEXT,
    "gateway_txn_id" TEXT,
    "amount_paise" INTEGER NOT NULL,
    "status" "AttemptStatus" NOT NULL DEFAULT 'INITIATED',
    "last_queried_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "payment_attempts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "refund_records" (
    "id" UUID NOT NULL,
    "obligation_id" UUID NOT NULL,
    "attempt_id" UUID NOT NULL,
    "refund_idempotency_key" TEXT NOT NULL,
    "gateway_refund_id" TEXT,
    "amount_paise" INTEGER NOT NULL,
    "status" "RefundStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "refund_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment_gateway_events" (
    "id" UUID NOT NULL,
    "attempt_id" UUID,
    "source" TEXT NOT NULL,
    "gateway_txn_id" TEXT,
    "raw_status" TEXT NOT NULL,
    "payload_json" JSONB NOT NULL,
    "received_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payment_gateway_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "system_clock_state" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "mode" "ClockMode" NOT NULL DEFAULT 'REAL',
    "offset_ms" BIGINT NOT NULL DEFAULT 0,
    "frozen_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "system_clock_state_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "outbox_events" (
    "id" UUID NOT NULL,
    "event_type" TEXT NOT NULL,
    "schema_version" INTEGER NOT NULL DEFAULT 1,
    "aggregate_type" TEXT NOT NULL,
    "aggregate_id" TEXT NOT NULL,
    "aggregate_seq" BIGINT NOT NULL DEFAULT 1,
    "correlation_id" TEXT NOT NULL,
    "causation_id" TEXT,
    "payload_json" JSONB NOT NULL,
    "status" "OutboxStatus" NOT NULL DEFAULT 'PENDING',
    "occurred_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "published_at" TIMESTAMP(3),

    CONSTRAINT "outbox_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "processed_events" (
    "event_id" UUID NOT NULL,
    "consumer_group" TEXT NOT NULL,
    "processed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "processed_events_pkey" PRIMARY KEY ("event_id","consumer_group")
);

-- CreateTable
CREATE TABLE "job_dispatches" (
    "id" UUID NOT NULL,
    "queue_name" TEXT NOT NULL,
    "job_name" TEXT NOT NULL,
    "job_id" TEXT NOT NULL,
    "priority" INTEGER NOT NULL DEFAULT 10,
    "payload_json" JSONB NOT NULL,
    "status" "JobDispatchStatus" NOT NULL DEFAULT 'PENDING',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "next_retry_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "enqueued_at" TIMESTAMP(3),

    CONSTRAINT "job_dispatches_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "applicants_email_key" ON "applicants"("email");

-- CreateIndex
CREATE UNIQUE INDEX "applications_applicant_id_key" ON "applications"("applicant_id");

-- CreateIndex
CREATE INDEX "applications_applied_at_applicant_id_idx" ON "applications"("applied_at", "applicant_id");

-- CreateIndex
CREATE UNIQUE INDEX "fee_obligations_applicant_id_obligation_type_reference_id_key" ON "fee_obligations"("applicant_id", "obligation_type", "reference_id");

-- CreateIndex
CREATE UNIQUE INDEX "payment_attempts_idempotency_key_key" ON "payment_attempts"("idempotency_key");

-- CreateIndex
CREATE INDEX "payment_attempts_obligation_id_idx" ON "payment_attempts"("obligation_id");

-- CreateIndex
CREATE UNIQUE INDEX "refund_records_obligation_id_key" ON "refund_records"("obligation_id");

-- CreateIndex
CREATE UNIQUE INDEX "refund_records_refund_idempotency_key_key" ON "refund_records"("refund_idempotency_key");

-- CreateIndex
CREATE INDEX "payment_gateway_events_attempt_id_idx" ON "payment_gateway_events"("attempt_id");

-- CreateIndex
CREATE INDEX "outbox_events_status_occurred_at_idx" ON "outbox_events"("status", "occurred_at");

-- CreateIndex
CREATE UNIQUE INDEX "job_dispatches_job_id_key" ON "job_dispatches"("job_id");

-- CreateIndex
CREATE INDEX "job_dispatches_status_next_retry_at_idx" ON "job_dispatches"("status", "next_retry_at");

-- AddForeignKey
ALTER TABLE "applications" ADD CONSTRAINT "applications_applicant_id_fkey" FOREIGN KEY ("applicant_id") REFERENCES "applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment_attempts" ADD CONSTRAINT "payment_attempts_obligation_id_fkey" FOREIGN KEY ("obligation_id") REFERENCES "fee_obligations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "refund_records" ADD CONSTRAINT "refund_records_obligation_id_fkey" FOREIGN KEY ("obligation_id") REFERENCES "fee_obligations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;


-- Phase 1 DB-Level Invariant Guards (App & Payment)
CREATE UNIQUE INDEX "uq_payment_attempts_gateway_txn_id_not_null"
  ON "payment_attempts"("gateway_txn_id")
  WHERE "gateway_txn_id" IS NOT NULL;
