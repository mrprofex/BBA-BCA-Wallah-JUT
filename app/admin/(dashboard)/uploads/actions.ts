"use server";

import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import {
  choice,
  FormError,
  id,
  integer,
  messageOf,
  text,
} from "@/lib/admin/forms";
import { revalidateAdmin } from "@/lib/admin/revalidate";

const COURSES = ["BBA", "BCA"] as const;
const TYPES = [
  "SYLLABUS",
  "PYQ",
  "SAMPLE_QUESTION",
  "NOTES",
  "EBOOK",
  "IMPORTANT_QUESTION",
  "OTHER",
] as const;
const REDIRECT = "/admin/uploads";
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_BYTES = 25 * 1024 * 1024;

export async function uploadResource(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;

  try {
    const title = text(formData, "title", {
      required: true,
      max: 255,
      label: "Title",
    });
    const course = choice(formData, "course", COURSES, "course");
    const semester = integer(formData, "semester", {
      min: 1,
      max: 6,
      label: "Semester",
    });
    const type = choice(formData, "type", TYPES, "resource type");
    if (!title) throw new Error("Title is required.");

    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) {
      throw new FormError("Choose a PDF file to upload.");
    }
    if (file.size > MAX_BYTES) {
      throw new FormError("Files must be 25 MB or smaller.");
    }
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      throw new FormError("Only PDF files are supported.");
    }

    await mkdir(UPLOAD_DIR, { recursive: true });
    const storedName = `${randomUUID()}.pdf`;
    await writeFile(path.join(UPLOAD_DIR, storedName), Buffer.from(await file.arrayBuffer()));

    const subjectRaw = formData.get("subjectId");
    const subjectValue =
      typeof subjectRaw === "string" ? subjectRaw.trim() : "";
    const subjectId = /^\d+$/.test(subjectValue) ? BigInt(subjectValue) : null;

    await prisma.academicResource.create({
      data: {
        title,
        course,
        semester,
        subjectId,
        type,
        sessionYear: text(formData, "sessionYear", {
          max: 255,
          label: "Session / year",
        }),
        fileUrl: `/uploads/${storedName}`,
        description: text(formData, "description", {
          max: 1500,
          label: "Description",
        }),
        featured: false,
        active: true,
      },
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(REDIRECT);
  redirect(`${REDIRECT}?ok=uploaded`);
}

export async function deleteUpload(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;

  try {
    const resourceId = id(formData);
    const resource = await prisma.academicResource.findUnique({
      where: { id: resourceId },
      select: { fileUrl: true },
    });

    if (resource?.fileUrl?.startsWith("/uploads/")) {
      const fileName = resource.fileUrl.slice("/uploads/".length);
      if (/^[a-f0-9-]+\.pdf$/i.test(fileName)) {
        await unlink(path.join(UPLOAD_DIR, fileName)).catch(() => undefined);
      }
    }

    await prisma.downloadEvent.deleteMany({ where: { resourceId } });
    await prisma.academicResource.delete({ where: { id: resourceId } });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(REDIRECT);
  redirect(`${REDIRECT}?ok=deleted`);
}