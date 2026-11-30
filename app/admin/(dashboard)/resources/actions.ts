"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import {
  choice,
  flag,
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
const REDIRECT = "/admin/resources";

function fileUrlValue(formData: FormData): string | null {
  const value = text(formData, "fileUrl", { max: 255, label: "File URL" });
  if (!value) return null;
  if (!value.startsWith("/") && !/^https?:\/\//i.test(value)) {
    throw new FormError("File URL must start with / or http(s)://.");
  }
  return value;
}

function subjectIdValue(formData: FormData): bigint | null {
  const raw = formData.get("subjectId");
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value) return null;
  if (!/^\d+$/.test(value)) throw new FormError("Choose a valid subject.");
  return BigInt(value);
}

export async function createResource(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    const title = text(formData, "title", { required: true, max: 255, label: "Title" });
    const course = choice(formData, "course", COURSES, "course");
    const semester = integer(formData, "semester", {
      min: 1,
      max: 6,
      label: "Semester",
    });
    const type = choice(formData, "type", TYPES, "resource type");
    if (!title) throw new Error("Title is required.");

    await prisma.academicResource.create({
      data: {
        title,
        course,
        semester,
        subjectId: subjectIdValue(formData),
        type,
        sessionYear: text(formData, "sessionYear", {
          max: 255,
          label: "Session / year",
        }),
        fileUrl: fileUrlValue(formData),
        description: text(formData, "description", {
          max: 1500,
          label: "Description",
        }),
        featured: flag(formData, "featured"),
        active: flag(formData, "active"),
      },
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(REDIRECT);
  redirect(`${REDIRECT}?ok=created`);
}

export async function updateResource(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    const resourceId = id(formData);
    const title = text(formData, "title", { required: true, max: 255, label: "Title" });
    const course = choice(formData, "course", COURSES, "course");
    const semester = integer(formData, "semester", {
      min: 1,
      max: 6,
      label: "Semester",
    });
    const type = choice(formData, "type", TYPES, "resource type");
    if (!title) throw new Error("Title is required.");

    await prisma.academicResource.update({
      where: { id: resourceId },
      data: {
        title,
        course,
        semester,
        subjectId: subjectIdValue(formData),
        type,
        sessionYear: text(formData, "sessionYear", {
          max: 255,
          label: "Session / year",
        }),
        fileUrl: fileUrlValue(formData),
        description: text(formData, "description", {
          max: 1500,
          label: "Description",
        }),
        featured: flag(formData, "featured"),
        active: flag(formData, "active"),
      },
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(REDIRECT);
  redirect(`${REDIRECT}?ok=updated`);
}

export async function setResourceActive(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    await prisma.academicResource.update({
      where: { id: id(formData) },
      data: { active: flag(formData, "active") },
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(REDIRECT);
  redirect(`${REDIRECT}?ok=updated`);
}

export async function deleteResource(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    const resourceId = id(formData);
    await prisma.downloadEvent.deleteMany({ where: { resourceId } });
    await prisma.academicResource.delete({ where: { id: resourceId } });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(REDIRECT);
  redirect(`${REDIRECT}?ok=deleted`);
}