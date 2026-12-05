-- CreateSchema

-- CreateEnum
CREATE TYPE "CentreStatus" AS ENUM ('OPEN', 'CANCELLED');

-- CreateEnum
CREATE TYPE "AllocationRunType" AS ENUM ('BULK', 'CANCELLATION_REALLOC');

-- CreateEnum
CREATE TYPE "AllocationRunStatus" AS ENUM ('RUNNING', 'COMPLETED', 'NO_OP_IDENTICAL', 'FAILED');

-- CreateEnum
CREATE TYPE "SeatAssignmentStatus" AS ENUM ('ACTIVE', 'SUPERSEDED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "AdmitCardStatus" AS ENUM ('PENDING', 'READY', 'REVOKED');

-- CreateEnum
CREATE TYPE "AdmitCardVersionStatus" AS ENUM ('GENERATING', 'ACTIVE', 'SUPERSEDED', 'REVOKED');

-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('PENDING', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "JobDispatchStatus" AS ENUM ('PENDING', 'ENQUEUED', 'COMPLETED', 'FAILED');

-- CreateTable
CREATE TABLE "applicant_allocation_inputs" (
    "applicant_id" UUID NOT NULL,
    "exam_cycle" TEXT NOT NULL,
    "pref_district_1" TEXT NOT NULL,
    "pref_district_2" TEXT NOT NULL,
    "pref_district_3" TEXT NOT NULL,
    "needs_ground_floor" BOOLEAN NOT NULL DEFAULT false,
    "needs_scribe" BOOLEAN NOT NULL DEFAULT false,
    "photo_object_key" TEXT,
    "photo_sha256" TEXT,
    "eligible_for_allocation" BOOLEAN NOT NULL DEFAULT false,
    "applied_at" TIMESTAMP(3) NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "applicant_allocation_inputs_pkey" PRIMARY KEY ("applicant_id")
);

-- CreateTable
CREATE TABLE "centres" (
    "id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "district_code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "status" "CentreStatus" NOT NULL DEFAULT 'OPEN',

    CONSTRAINT "centres_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "centre_shifts" (
    "id" UUID NOT NULL,
    "centre_id" UUID NOT NULL,
    "shift_id" INTEGER NOT NULL,
    "total_capacity" INTEGER NOT NULL,
    "ground_floor_capacity" INTEGER NOT NULL,
    "scribe_capacity" INTEGER NOT NULL,
    "total_allocated" INTEGER NOT NULL DEFAULT 0,
    "ground_floor_allocated" INTEGER NOT NULL DEFAULT 0,
    "scribe_allocated" INTEGER NOT NULL DEFAULT 0,
    "status" "CentreStatus" NOT NULL DEFAULT 'OPEN',

    CONSTRAINT "centre_shifts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "allocation_runs" (
    "id" UUID NOT NULL,
    "run_type" "AllocationRunType" NOT NULL,
    "status" "AllocationRunStatus" NOT NULL DEFAULT 'RUNNING',
    "result_checksum" TEXT,
    "placed_count" INTEGER NOT NULL DEFAULT 0,
    "unplaced_count" INTEGER NOT NULL DEFAULT 0,
    "started_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completed_at" TIMESTAMP(3),

    CONSTRAINT "allocation_runs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "seat_assignments" (
    "id" UUID NOT NULL,
    "allocation_run_id" UUID NOT NULL,
    "applicant_id" UUID NOT NULL,
    "centre_shift_id" UUID NOT NULL,
    "seat_number" INTEGER NOT NULL,
    "is_ground_floor" BOOLEAN NOT NULL,
    "has_scribe" BOOLEAN NOT NULL,
    "status" "SeatAssignmentStatus" NOT NULL DEFAULT 'ACTIVE',
    "assigned_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "seat_assignments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "unplaced_allocations" (
    "id" UUID NOT NULL,
    "allocation_run_id" UUID NOT NULL,
    "applicant_id" UUID NOT NULL,
    "reason_code" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'MANUAL_PLACEMENT_REQUIRED',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "unplaced_allocations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admit_cards" (
    "id" UUID NOT NULL,
    "applicant_id" UUID NOT NULL,
    "active_version" INTEGER NOT NULL DEFAULT 0,
    "status" "AdmitCardStatus" NOT NULL DEFAULT 'PENDING',
    "current_object_key" TEXT,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admit_cards_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admit_card_versions" (
    "id" UUID NOT NULL,
    "admit_card_id" UUID NOT NULL,
    "applicant_id" UUID NOT NULL,
    "version_no" INTEGER NOT NULL,
    "seat_assignment_id" UUID NOT NULL,
    "photo_sha256" TEXT NOT NULL,
    "qr_token_jti" TEXT NOT NULL,
    "object_key" TEXT NOT NULL,
    "status" "AdmitCardVersionStatus" NOT NULL DEFAULT 'GENERATING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "admit_card_versions_pkey" PRIMARY KEY ("id")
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
CREATE INDEX "applicant_allocation_inputs_eligible_for_allocation_needs_g_idx" ON "applicant_allocation_inputs"("eligible_for_allocation", "needs_ground_floor", "needs_scribe", "applied_at", "applicant_id");

-- CreateIndex
CREATE UNIQUE INDEX "centres_code_key" ON "centres"("code");

-- CreateIndex
CREATE INDEX "centres_district_code_status_code_idx" ON "centres"("district_code", "status", "code");

-- CreateIndex
CREATE UNIQUE INDEX "centre_shifts_centre_id_shift_id_key" ON "centre_shifts"("centre_id", "shift_id");

-- CreateIndex
CREATE INDEX "seat_assignments_applicant_id_status_idx" ON "seat_assignments"("applicant_id", "status");

-- CreateIndex
CREATE INDEX "seat_assignments_centre_shift_id_status_seat_number_idx" ON "seat_assignments"("centre_shift_id", "status", "seat_number");

-- CreateIndex
CREATE INDEX "unplaced_allocations_allocation_run_id_idx" ON "unplaced_allocations"("allocation_run_id");

-- CreateIndex
CREATE UNIQUE INDEX "admit_cards_applicant_id_key" ON "admit_cards"("applicant_id");

-- CreateIndex
CREATE UNIQUE INDEX "admit_card_versions_qr_token_jti_key" ON "admit_card_versions"("qr_token_jti");

-- CreateIndex
CREATE UNIQUE INDEX "admit_card_versions_applicant_id_version_no_key" ON "admit_card_versions"("applicant_id", "version_no");

-- CreateIndex
CREATE INDEX "outbox_events_status_occurred_at_idx" ON "outbox_events"("status", "occurred_at");

-- CreateIndex
CREATE UNIQUE INDEX "job_dispatches_job_id_key" ON "job_dispatches"("job_id");

-- CreateIndex
CREATE INDEX "job_dispatches_status_next_retry_at_idx" ON "job_dispatches"("status", "next_retry_at");

-- AddForeignKey
ALTER TABLE "centre_shifts" ADD CONSTRAINT "centre_shifts_centre_id_fkey" FOREIGN KEY ("centre_id") REFERENCES "centres"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "seat_assignments" ADD CONSTRAINT "seat_assignments_centre_shift_id_fkey" FOREIGN KEY ("centre_shift_id") REFERENCES "centre_shifts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "admit_card_versions" ADD CONSTRAINT "admit_card_versions_admit_card_id_fkey" FOREIGN KEY ("admit_card_id") REFERENCES "admit_cards"("id") ON DELETE RESTRICT ON UPDATE CASCADE;


-- Phase 1 DB-Level Invariant Guards (Allocation & Admit Card)
ALTER TABLE "centre_shifts"
  ADD CONSTRAINT "chk_centre_shifts_total_cap"
    CHECK ("total_allocated" >= 0 AND "total_allocated" <= "total_capacity"),
  ADD CONSTRAINT "chk_centre_shifts_gf_cap"
    CHECK ("ground_floor_allocated" >= 0 AND "ground_floor_allocated" <= "ground_floor_capacity"),
  ADD CONSTRAINT "chk_centre_shifts_scribe_cap"
    CHECK ("scribe_allocated" >= 0 AND "scribe_allocated" <= "scribe_capacity"),
  ADD CONSTRAINT "chk_centre_shifts_gf_le_total"
    CHECK ("ground_floor_capacity" <= "total_capacity");

CREATE UNIQUE INDEX "uq_active_seat_per_applicant"
  ON "seat_assignments"("applicant_id")
  WHERE "status" = 'ACTIVE';

CREATE UNIQUE INDEX "uq_centre_shift_seat_no"
  ON "seat_assignments"("centre_shift_id", "seat_number")
  WHERE "status" = 'ACTIVE';
