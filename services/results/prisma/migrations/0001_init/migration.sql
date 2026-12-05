-- CreateSchema

-- CreateEnum
CREATE TYPE "PublicationStatus" AS ENUM ('DRAFT', 'PREPARED', 'SCHEDULED', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "SelectionStatus" AS ENUM ('SELECTED', 'WITHDRAWN_REVISION');

-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('PENDING', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "JobDispatchStatus" AS ENUM ('PENDING', 'ENQUEUED', 'COMPLETED', 'FAILED');

-- CreateTable
CREATE TABLE "candidate_result_inputs" (
    "applicant_id" UUID NOT NULL,
    "dob" DATE NOT NULL,
    "dept_preferences" JSONB NOT NULL DEFAULT '[]',
    "shift_id" INTEGER,
    "raw_score" DECIMAL(8,2),
    "normalised_score" DECIMAL(8,2),
    "wrong_count" INTEGER,
    "disposition" TEXT,
    "score_lineage_json" JSONB,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "candidate_result_inputs_pkey" PRIMARY KEY ("applicant_id")
);

-- CreateTable
CREATE TABLE "result_publications" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "status" "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
    "prepared_revision" INTEGER NOT NULL DEFAULT 0,
    "scheduled_revision" INTEGER NOT NULL DEFAULT 0,
    "active_revision" INTEGER NOT NULL DEFAULT 0,
    "scheduled_published_at" TIMESTAMP(3),
    "published_at" TIMESTAMP(3),
    "completeness_verified" BOOLEAN NOT NULL DEFAULT false,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "result_publications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "result_revisions" (
    "revision_number" INTEGER NOT NULL,
    "answer_key_version_map_json" JSONB NOT NULL,
    "normalisation_version_id" UUID NOT NULL,
    "reason_code" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "merit_checksum" TEXT NOT NULL,
    "published_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "result_revisions_pkey" PRIMARY KEY ("revision_number")
);

-- CreateTable
CREATE TABLE "merit_entries" (
    "revision_number" INTEGER NOT NULL,
    "applicant_id" UUID NOT NULL,
    "rank" INTEGER NOT NULL,
    "normalised_score" DECIMAL(8,2) NOT NULL,
    "raw_score" DECIMAL(8,2) NOT NULL,
    "wrong_count" INTEGER NOT NULL,
    "dob" DATE NOT NULL,
    "selected_dept_id" TEXT,
    "score_lineage_json" JSONB NOT NULL,

    CONSTRAINT "merit_entries_pkey" PRIMARY KEY ("revision_number","applicant_id")
);

-- CreateTable
CREATE TABLE "department_selections" (
    "revision_number" INTEGER NOT NULL,
    "department_id" TEXT NOT NULL,
    "applicant_id" UUID NOT NULL,
    "rank" INTEGER NOT NULL,
    "status" "SelectionStatus" NOT NULL DEFAULT 'SELECTED',

    CONSTRAINT "department_selections_pkey" PRIMARY KEY ("revision_number","department_id","applicant_id")
);

-- CreateTable
CREATE TABLE "event_archive" (
    "stream_seq" BIGSERIAL NOT NULL,
    "stream_id" TEXT NOT NULL,
    "event_id" UUID NOT NULL,
    "event_type" TEXT NOT NULL,
    "schema_version" INTEGER NOT NULL,
    "aggregate_type" TEXT NOT NULL,
    "aggregate_id" TEXT NOT NULL,
    "aggregate_seq" BIGINT NOT NULL,
    "correlation_id" TEXT NOT NULL,
    "occurred_at" TIMESTAMP(3) NOT NULL,
    "payload_json" JSONB NOT NULL,
    "archived_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "event_archive_pkey" PRIMARY KEY ("stream_seq")
);

-- CreateTable
CREATE TABLE "replay_checkpoints" (
    "projector_name" TEXT NOT NULL,
    "last_stream_id" TEXT NOT NULL,
    "last_stream_seq" BIGINT NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "replay_checkpoints_pkey" PRIMARY KEY ("projector_name")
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
CREATE INDEX "merit_entries_revision_number_rank_idx" ON "merit_entries"("revision_number", "rank");

-- CreateIndex
CREATE UNIQUE INDEX "event_archive_stream_id_key" ON "event_archive"("stream_id");

-- CreateIndex
CREATE UNIQUE INDEX "event_archive_event_id_key" ON "event_archive"("event_id");

-- CreateIndex
CREATE INDEX "event_archive_aggregate_type_aggregate_id_aggregate_seq_idx" ON "event_archive"("aggregate_type", "aggregate_id", "aggregate_seq");

-- CreateIndex
CREATE INDEX "outbox_events_status_occurred_at_idx" ON "outbox_events"("status", "occurred_at");

-- CreateIndex
CREATE UNIQUE INDEX "job_dispatches_job_id_key" ON "job_dispatches"("job_id");

-- CreateIndex
CREATE INDEX "job_dispatches_status_next_retry_at_idx" ON "job_dispatches"("status", "next_retry_at");

