-- CreateSchema

-- CreateEnum
CREATE TYPE "NotificationIntentStatus" AS ENUM ('PENDING', 'DELIVERED_AT_LEAST_ONCE', 'EXHAUSTED');

-- CreateEnum
CREATE TYPE "NotificationChannel" AS ENUM ('SMS', 'WHATSAPP');

-- CreateEnum
CREATE TYPE "DispatchStatus" AS ENUM ('QUEUED', 'DISPATCHING', 'ACCEPTED_BY_PROVIDER', 'DELIVERED', 'UNCERTAIN', 'FAILED');

-- CreateEnum
CREATE TYPE "DeptDeliveryStatus" AS ENUM ('PENDING', 'DELIVERED', 'RETRYING', 'DLQ');

-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('PENDING', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "JobDispatchStatus" AS ENUM ('PENDING', 'ENQUEUED', 'COMPLETED', 'FAILED');

-- CreateTable
CREATE TABLE "candidate_contacts" (
    "applicant_id" UUID NOT NULL,
    "phone" TEXT NOT NULL,
    "whatsapp_opt_in" BOOLEAN NOT NULL DEFAULT true,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "candidate_contacts_pkey" PRIMARY KEY ("applicant_id")
);

-- CreateTable
CREATE TABLE "notification_intents" (
    "id" UUID NOT NULL,
    "applicant_id" UUID NOT NULL,
    "source_event_id" UUID NOT NULL,
    "notification_type" TEXT NOT NULL,
    "priority" INTEGER NOT NULL DEFAULT 10,
    "payload_json" JSONB NOT NULL,
    "status" "NotificationIntentStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notification_intents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "channel_dispatches" (
    "id" UUID NOT NULL,
    "intent_id" UUID NOT NULL,
    "channel" "NotificationChannel" NOT NULL,
    "idempotency_key" TEXT NOT NULL,
    "provider_msg_id" TEXT,
    "status" "DispatchStatus" NOT NULL DEFAULT 'QUEUED',
    "attempt_count" INTEGER NOT NULL DEFAULT 0,
    "sent_at" TIMESTAMP(3),
    "receipt_deadline_at" TIMESTAMP(3),
    "delivered_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "channel_dispatches_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "department_endpoints" (
    "department_id" TEXT NOT NULL,
    "webhook_url" TEXT NOT NULL,
    "hmac_secret_env" TEXT NOT NULL,

    CONSTRAINT "department_endpoints_pkey" PRIMARY KEY ("department_id")
);

-- CreateTable
CREATE TABLE "department_deliveries" (
    "id" UUID NOT NULL,
    "department_id" TEXT NOT NULL,
    "source_event_id" UUID NOT NULL,
    "revision_number" INTEGER NOT NULL,
    "idempotency_key" TEXT NOT NULL,
    "payload_json" JSONB NOT NULL,
    "status" "DeptDeliveryStatus" NOT NULL DEFAULT 'PENDING',
    "attempt_count" INTEGER NOT NULL DEFAULT 0,
    "next_retry_at" TIMESTAMP(3),
    "last_error" TEXT,
    "delivered_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "department_deliveries_pkey" PRIMARY KEY ("id")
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
CREATE UNIQUE INDEX "notification_intents_applicant_id_source_event_id_key" ON "notification_intents"("applicant_id", "source_event_id");

-- CreateIndex
CREATE UNIQUE INDEX "channel_dispatches_idempotency_key_key" ON "channel_dispatches"("idempotency_key");

-- CreateIndex
CREATE INDEX "channel_dispatches_channel_status_receipt_deadline_at_idx" ON "channel_dispatches"("channel", "status", "receipt_deadline_at");

-- CreateIndex
CREATE UNIQUE INDEX "channel_dispatches_intent_id_channel_key" ON "channel_dispatches"("intent_id", "channel");

-- CreateIndex
CREATE UNIQUE INDEX "department_deliveries_idempotency_key_key" ON "department_deliveries"("idempotency_key");

-- CreateIndex
CREATE INDEX "department_deliveries_status_next_retry_at_idx" ON "department_deliveries"("status", "next_retry_at");

-- CreateIndex
CREATE INDEX "outbox_events_status_occurred_at_idx" ON "outbox_events"("status", "occurred_at");

-- CreateIndex
CREATE UNIQUE INDEX "job_dispatches_job_id_key" ON "job_dispatches"("job_id");

-- CreateIndex
CREATE INDEX "job_dispatches_status_next_retry_at_idx" ON "job_dispatches"("status", "next_retry_at");

-- AddForeignKey
ALTER TABLE "channel_dispatches" ADD CONSTRAINT "channel_dispatches_intent_id_fkey" FOREIGN KEY ("intent_id") REFERENCES "notification_intents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

