"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { revalidateAdmin } from "@/lib/admin/revalidate";
import { prisma } from "@/lib/prisma";
import {
  choice,
  flag,
  id,
  integer,
  messageOf,
  text,
} from "@/lib/admin/forms";

const COURSES = ["BBA", "BCA"] as const;
const REDIRECT = "/admin/subjects";

function revalidate() {
  revalidateAdmin(REDIRECT);
  revalidatePath("/subjects");
}

export async function createSubject(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    const name = text(formData, "name", { required: true, max: 255, label: "Subject name" });
    const code = text(formData, "code", { max: 255, label: "Subject code" });
    const course = choice(formData, "course", COURSES, "course");
    const semester = integer(formData, "semester", {
      min: 1,
      max: 6,
      label: "Semester",
    });
    if (!name) throw new Error("Subject name is required.");

    await prisma.subject.create({
      data: { name, code, course, semester, active: flag(formData, "active") },
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidate();
  redirect(`${REDIRECT}?ok=created`);
}

export async function updateSubject(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    const subjectId = id(formData);
    const name = text(formData, "name", { required: true, max: 255, label: "Subject name" });
    const code = text(formData, "code", { max: 255, label: "Subject code" });
    const course = choice(formData, "course", COURSES, "course");
    const semester = integer(formData, "semester", {
      min: 1,
      max: 6,
      label: "Semester",
    });
    if (!name) throw new Error("Subject name is required.");

    await prisma.subject.update({
      where: { id: subjectId },
      data: { name, code, course, semester, active: flag(formData, "active") },
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidate();
  redirect(`${REDIRECT}?ok=updated`);
}

export async function setSubjectActive(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    const subjectId = id(formData);
    const active = flag(formData, "active");
    await prisma.subject.update({
      where: { id: subjectId },
      data: { active },
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidate();
  redirect(`${REDIRECT}?ok=updated`);
}

export async function deleteSubject(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    const subjectId = id(formData);
    const resources = await prisma.academicResource.count({
      where: { subjectId },
    });
    if (resources > 0) {
      await prisma.subject.update({
        where: { id: subjectId },
        data: { active: false },
      });
    } else {
      await prisma.subject.delete({ where: { id: subjectId } });
    }
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidate();
  redirect(`${REDIRECT}?ok=deleted`);
}