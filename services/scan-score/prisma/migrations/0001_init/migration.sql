-- CreateSchema

-- CreateEnum
CREATE TYPE "UploadSessionStatus" AS ENUM ('UPLOADING', 'COMPLETED', 'DUPLICATE_IGNORED');

-- CreateEnum
CREATE TYPE "SheetIngestStatus" AS ENUM ('RECEIVED', 'OMR_PARSED', 'MANUAL_REVIEW_PENDING', 'CORRUPT_DLQ', 'UNRESOLVED_ATTENDANCE_CONFLICT', 'SCORED_FINAL', 'FLAGGED_ABSENT', 'REJECTED_UNRECOVERABLE', 'CONFIRMED_MISSING_NO_SHEET');

-- CreateEnum
CREATE TYPE "ReviewDisposition" AS ENUM ('PENDING', 'TRANSCRIBED', 'UNRECOVERABLE');

-- CreateEnum
CREATE TYPE "AttendanceStatus" AS ENUM ('PRESENT', 'ABSENT');

-- CreateEnum
CREATE TYPE "AnswerKeyStage" AS ENUM ('PROVISIONAL', 'REVISED', 'FINAL');

-- CreateEnum
CREATE TYPE "ObjectionResolution" AS ENUM ('PENDING', 'UPHELD', 'REJECTED');

-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('PENDING', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "JobDispatchStatus" AS ENUM ('PENDING', 'ENQUEUED', 'COMPLETED', 'FAILED');

-- CreateTable
CREATE TABLE "upload_sessions" (
    "id" UUID NOT NULL,
    "hub_id" TEXT NOT NULL,
    "batch_checksum" TEXT NOT NULL,
    "total_chunks" INTEGER NOT NULL,
    "received_chunks_json" JSONB NOT NULL DEFAULT '[]',
    "status" "UploadSessionStatus" NOT NULL DEFAULT 'UPLOADING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "upload_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "answer_sheets" (
    "id" UUID NOT NULL,
    "applicant_id" UUID NOT NULL,
    "shift_id" INTEGER NOT NULL,
    "barcode" TEXT NOT NULL,
    "object_key" TEXT NOT NULL,
    "image_sha256" TEXT NOT NULL,
    "ingest_status" "SheetIngestStatus" NOT NULL DEFAULT 'RECEIVED',
    "parsed_responses_json" JSONB,
    "disposition_reason" TEXT,
    "operator_id" TEXT,
    "resolved_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "answer_sheets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "manual_review_tasks" (
    "id" UUID NOT NULL,
    "sheet_id" UUID NOT NULL,
    "reason" TEXT NOT NULL,
    "assigned_to" TEXT,
    "resolved_responses_json" JSONB,
    "disposition" "ReviewDisposition" NOT NULL DEFAULT 'PENDING',
    "resolved_at" TIMESTAMP(3),

    CONSTRAINT "manual_review_tasks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "corrupt_sheet_quarantine" (
    "id" UUID NOT NULL,
    "hub_id" TEXT NOT NULL,
    "batch_id" TEXT NOT NULL,
    "object_key" TEXT NOT NULL,
    "error_reason" TEXT NOT NULL,
    "resolved" BOOLEAN NOT NULL DEFAULT false,
    "operator_id" TEXT,
    "resolved_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "corrupt_sheet_quarantine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "attendance_records" (
    "id" UUID NOT NULL,
    "applicant_id" UUID NOT NULL,
    "shift_id" INTEGER NOT NULL,
    "centre_id" UUID NOT NULL,
    "status" "AttendanceStatus" NOT NULL,
    "marked_at" TIMESTAMP(3) NOT NULL,
    "synced_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "attendance_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "answer_key_versions" (
    "id" UUID NOT NULL,
    "shift_id" INTEGER NOT NULL,
    "version_no" INTEGER NOT NULL,
    "stage" "AnswerKeyStage" NOT NULL,
    "key_items_json" JSONB NOT NULL,
    "published_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "answer_key_versions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "objections" (
    "id" UUID NOT NULL,
    "applicant_id" UUID NOT NULL,
    "shift_id" INTEGER NOT NULL,
    "question_no" INTEGER NOT NULL,
    "key_version_id" UUID NOT NULL,
    "rationale" TEXT NOT NULL,
    "payment_status" TEXT NOT NULL DEFAULT 'PENDING_PAY',
    "resolution" "ObjectionResolution" NOT NULL DEFAULT 'PENDING',
    "resolved_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "objections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "normalisation_versions" (
    "id" UUID NOT NULL,
    "exam_cycle" TEXT NOT NULL,
    "version_no" INTEGER NOT NULL,
    "shift_stats_json" JSONB NOT NULL,
    "overall_mean" DECIMAL(12,6) NOT NULL,
    "overall_sd" DECIMAL(12,6) NOT NULL,
    "is_final" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "normalisation_versions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sheet_evaluations" (
    "id" UUID NOT NULL,
    "sheet_id" UUID NOT NULL,
    "answer_key_version_id" UUID NOT NULL,
    "normalisation_version_id" UUID,
    "raw_score" DECIMAL(8,2) NOT NULL,
    "normalised_score" DECIMAL(8,2),
    "correct_count" INTEGER NOT NULL,
    "wrong_count" INTEGER NOT NULL,
    "blank_count" INTEGER NOT NULL,
    "question_breakdown_json" JSONB NOT NULL,
    "is_current" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sheet_evaluations_pkey" PRIMARY KEY ("id")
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
CREATE UNIQUE INDEX "upload_sessions_hub_id_batch_checksum_key" ON "upload_sessions"("hub_id", "batch_checksum");

-- CreateIndex
CREATE UNIQUE INDEX "answer_sheets_barcode_key" ON "answer_sheets"("barcode");

-- CreateIndex
CREATE UNIQUE INDEX "answer_sheets_image_sha256_key" ON "answer_sheets"("image_sha256");

-- CreateIndex
CREATE INDEX "answer_sheets_shift_id_ingest_status_idx" ON "answer_sheets"("shift_id", "ingest_status");

-- CreateIndex
CREATE UNIQUE INDEX "answer_sheets_applicant_id_shift_id_key" ON "answer_sheets"("applicant_id", "shift_id");

-- CreateIndex
CREATE UNIQUE INDEX "manual_review_tasks_sheet_id_key" ON "manual_review_tasks"("sheet_id");

-- CreateIndex
CREATE INDEX "manual_review_tasks_disposition_idx" ON "manual_review_tasks"("disposition");

-- CreateIndex
CREATE UNIQUE INDEX "attendance_records_applicant_id_shift_id_key" ON "attendance_records"("applicant_id", "shift_id");

-- CreateIndex
CREATE UNIQUE INDEX "answer_key_versions_shift_id_version_no_key" ON "answer_key_versions"("shift_id", "version_no");

-- CreateIndex
CREATE UNIQUE INDEX "objections_applicant_id_shift_id_question_no_key_version_id_key" ON "objections"("applicant_id", "shift_id", "question_no", "key_version_id");

-- CreateIndex
CREATE UNIQUE INDEX "normalisation_versions_exam_cycle_version_no_key" ON "normalisation_versions"("exam_cycle", "version_no");

-- CreateIndex
CREATE UNIQUE INDEX "sheet_evaluations_sheet_id_answer_key_version_id_normalisat_key" ON "sheet_evaluations"("sheet_id", "answer_key_version_id", "normalisation_version_id");

-- CreateIndex
CREATE INDEX "outbox_events_status_occurred_at_idx" ON "outbox_events"("status", "occurred_at");

-- CreateIndex
CREATE UNIQUE INDEX "job_dispatches_job_id_key" ON "job_dispatches"("job_id");

-- CreateIndex
CREATE INDEX "job_dispatches_status_next_retry_at_idx" ON "job_dispatches"("status", "next_retry_at");

-- AddForeignKey
ALTER TABLE "manual_review_tasks" ADD CONSTRAINT "manual_review_tasks_sheet_id_fkey" FOREIGN KEY ("sheet_id") REFERENCES "answer_sheets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sheet_evaluations" ADD CONSTRAINT "sheet_evaluations_sheet_id_fkey" FOREIGN KEY ("sheet_id") REFERENCES "answer_sheets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sheet_evaluations" ADD CONSTRAINT "sheet_evaluations_answer_key_version_id_fkey" FOREIGN KEY ("answer_key_version_id") REFERENCES "answer_key_versions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sheet_evaluations" ADD CONSTRAINT "sheet_evaluations_normalisation_version_id_fkey" FOREIGN KEY ("normalisation_version_id") REFERENCES "normalisation_versions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

