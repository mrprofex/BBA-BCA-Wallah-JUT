"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import {
  date,
  flag,
  FormError,
  id,
  messageOf,
  text,
} from "@/lib/admin/forms";
import { revalidateAdmin } from "@/lib/admin/revalidate";

const REDIRECT = "/admin/notices";

function urlValue(formData: FormData): string | null {
  const value = text(formData, "externalUrl", { max: 255, label: "External URL" });
  if (!value) return null;
  if (!/^https?:\/\//i.test(value)) {
    throw new FormError("External URL must start with http(s)://.");
  }
  return value;
}

export async function createNotice(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    const title = text(formData, "title", { required: true, max: 255, label: "Title" });
    if (!title) throw new Error("Title is required.");

    await prisma.notice.create({
      data: {
        title,
        content: text(formData, "content", { max: 3000, label: "Content" }),
        category: text(formData, "category", { max: 255, label: "Category" }),
        externalUrl: urlValue(formData),
        noticeDate: date(formData, "noticeDate", "notice date"),
        pinned: flag(formData, "pinned"),
        active: flag(formData, "active"),
        createdAt: new Date(),
      },
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(REDIRECT);
  redirect(`${REDIRECT}?ok=created`);
}

export async function updateNotice(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    const noticeId = id(formData);
    const title = text(formData, "title", { required: true, max: 255, label: "Title" });
    if (!title) throw new Error("Title is required.");

    await prisma.notice.update({
      where: { id: noticeId },
      data: {
        title,
        content: text(formData, "content", { max: 3000, label: "Content" }),
        category: text(formData, "category", { max: 255, label: "Category" }),
        externalUrl: urlValue(formData),
        noticeDate: date(formData, "noticeDate", "notice date"),
        pinned: flag(formData, "pinned"),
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

export async function setNoticeActive(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    await prisma.notice.update({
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

export async function deleteNotice(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  try {
    await prisma.notice.delete({ where: { id: id(formData) } });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(REDIRECT);
  redirect(`${REDIRECT}?ok=deleted`);
}