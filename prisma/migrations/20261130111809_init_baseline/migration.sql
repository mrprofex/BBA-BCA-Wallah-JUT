-- CreateEnum
CREATE TYPE "Course" AS ENUM ('BBA', 'BCA');

-- CreateEnum
CREATE TYPE "ResourceType" AS ENUM ('SYLLABUS', 'PYQ', 'SAMPLE_QUESTION', 'NOTES', 'EBOOK', 'IMPORTANT_QUESTION', 'OTHER');

-- CreateEnum
CREATE TYPE "OpportunityType" AS ENUM ('PLACEMENT', 'INTERNSHIP');

-- CreateTable
CREATE TABLE "subject" (
    "id" BIGSERIAL NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "code" VARCHAR(255),
    "course" "Course" NOT NULL,
    "semester" INTEGER NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "subject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "academic_resource" (
    "id" BIGSERIAL NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "course" "Course" NOT NULL,
    "semester" INTEGER NOT NULL,
    "subject_id" BIGINT,
    "type" "ResourceType" NOT NULL,
    "session_year" VARCHAR(255),
    "file_url" VARCHAR(255),
    "description" VARCHAR(1500),
    "download_count" BIGINT NOT NULL DEFAULT 0,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(6),

    CONSTRAINT "academic_resource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notice" (
    "id" BIGSERIAL NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "content" VARCHAR(3000),
    "category" VARCHAR(255),
    "external_url" VARCHAR(255),
    "notice_date" DATE,
    "pinned" BOOLEAN NOT NULL DEFAULT false,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(6),

    CONSTRAINT "notice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "opportunity" (
    "id" BIGSERIAL NOT NULL,
    "type" "OpportunityType" NOT NULL,
    "company" VARCHAR(255) NOT NULL,
    "role" VARCHAR(255) NOT NULL,
    "location" VARCHAR(255),
    "batch" VARCHAR(255),
    "eligible_courses" VARCHAR(255),
    "eligibility" VARCHAR(255),
    "apply_url" VARCHAR(255),
    "deadline" DATE,
    "description" VARCHAR(2500),
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(6),

    CONSTRAINT "opportunity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "download_events" (
    "id" BIGSERIAL NOT NULL,
    "resource_id" BIGINT NOT NULL,
    "resource_title" VARCHAR(255) NOT NULL,
    "downloaded_at" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "download_events_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "uk_subject_name_course_semester" ON "subject"("name", "course", "semester");

-- CreateIndex
CREATE INDEX "idx_academic_resource_subject" ON "academic_resource"("subject_id");

-- CreateIndex
CREATE INDEX "idx_academic_resource_course_semester" ON "academic_resource"("course", "semester");

-- CreateIndex
CREATE INDEX "idx_academic_resource_active_featured" ON "academic_resource"("active", "featured");

-- CreateIndex
CREATE INDEX "idx_notice_active_pinned" ON "notice"("active", "pinned");

-- CreateIndex
CREATE INDEX "idx_notice_date" ON "notice"("notice_date");

-- CreateIndex
CREATE INDEX "idx_opportunity_type_active" ON "opportunity"("type", "active");

-- CreateIndex
CREATE INDEX "idx_opportunity_deadline" ON "opportunity"("deadline");

-- CreateIndex
CREATE INDEX "idx_download_event_time" ON "download_events"("downloaded_at");

-- CreateIndex
CREATE INDEX "idx_download_event_resource" ON "download_events"("resource_id");

-- AddForeignKey
ALTER TABLE "academic_resource" ADD CONSTRAINT "fk_academic_resource_subject" FOREIGN KEY ("subject_id") REFERENCES "subject"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
