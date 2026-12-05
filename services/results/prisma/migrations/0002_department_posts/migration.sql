ALTER TABLE "candidate_result_inputs" ADD COLUMN IF NOT EXISTS "full_name" TEXT;
ALTER TABLE "merit_entries" ADD COLUMN IF NOT EXISTS "full_name" TEXT;

CREATE TABLE IF NOT EXISTS "department_posts" (
    "department_id" TEXT NOT NULL,
    "department_name" TEXT NOT NULL,
    "quota_count" INTEGER NOT NULL,

    CONSTRAINT "department_posts_pkey" PRIMARY KEY ("department_id")
);
