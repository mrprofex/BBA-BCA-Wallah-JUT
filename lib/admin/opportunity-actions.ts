"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import {
  choice,
  date,
  flag,
  FormError,
  id,
  messageOf,
  text,
} from "@/lib/admin/forms";
import { revalidateAdmin } from "@/lib/admin/revalidate";

const TYPES = ["PLACEMENT", "INTERNSHIP"] as const;
type OpportunityType = (typeof TYPES)[number];

function target(type: OpportunityType): string {
  return type === "PLACEMENT" ? "/admin/placements" : "/admin/internships";
}

function urlValue(formData: FormData): string | null {
  const value = text(formData, "applyUrl", { max: 255, label: "Apply URL" });
  if (!value) return null;
  if (!/^https?:\/\//i.test(value)) {
    throw new FormError("Apply URL must start with http(s)://.");
  }
  return value;
}

function typeValue(formData: FormData): OpportunityType {
  return choice(formData, "type", TYPES, "opportunity type");
}

export async function createOpportunity(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  let type: OpportunityType = "PLACEMENT";

  try {
    type = typeValue(formData);
    const company = text(formData, "company", {
      required: true,
      max: 255,
      label: "Company",
    });
    const role = text(formData, "role", {
      required: true,
      max: 255,
      label: "Role",
    });
    if (!company || !role) throw new Error("Company and role are required.");

    await prisma.opportunity.create({
      data: {
        type,
        company,
        role,
        location: text(formData, "location", { max: 255, label: "Location" }),
        batch: text(formData, "batch", { max: 255, label: "Batch" }),
        eligibleCourses: text(formData, "eligibleCourses", {
          max: 255,
          label: "Eligible courses",
        }),
        eligibility: text(formData, "eligibility", {
          max: 255,
          label: "Eligibility",
        }),
        applyUrl: urlValue(formData),
        deadline: date(formData, "deadline", "deadline"),
        description: text(formData, "description", {
          max: 2500,
          label: "Description",
        }),
        featured: flag(formData, "featured"),
        active: flag(formData, "active"),
        createdAt: new Date(),
      },
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${target(type)}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(target(type));
  redirect(`${target(type)}?ok=created`);
}

export async function updateOpportunity(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  let type: OpportunityType = "PLACEMENT";

  try {
    const opportunityId = id(formData);
    type = typeValue(formData);
    const company = text(formData, "company", {
      required: true,
      max: 255,
      label: "Company",
    });
    const role = text(formData, "role", {
      required: true,
      max: 255,
      label: "Role",
    });
    if (!company || !role) throw new Error("Company and role are required.");

    await prisma.opportunity.update({
      where: { id: opportunityId },
      data: {
        type,
        company,
        role,
        location: text(formData, "location", { max: 255, label: "Location" }),
        batch: text(formData, "batch", { max: 255, label: "Batch" }),
        eligibleCourses: text(formData, "eligibleCourses", {
          max: 255,
          label: "Eligible courses",
        }),
        eligibility: text(formData, "eligibility", {
          max: 255,
          label: "Eligibility",
        }),
        applyUrl: urlValue(formData),
        deadline: date(formData, "deadline", "deadline"),
        description: text(formData, "description", {
          max: 2500,
          label: "Description",
        }),
        featured: flag(formData, "featured"),
        active: flag(formData, "active"),
      },
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${target(type)}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(target(type));
  redirect(`${target(type)}?ok=updated`);
}

export async function setOpportunityActive(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  let type: OpportunityType = "PLACEMENT";

  try {
    const opportunityId = id(formData);
    const row = await prisma.opportunity.findUnique({
      where: { id: opportunityId },
      select: { type: true },
    });
    type = row?.type ?? "PLACEMENT";
    await prisma.opportunity.update({
      where: { id: opportunityId },
      data: { active: flag(formData, "active") },
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${target(type)}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(target(type));
  redirect(`${target(type)}?ok=updated`);
}

export async function deleteOpportunity(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;
  let type: OpportunityType = "PLACEMENT";

  try {
    const opportunityId = id(formData);
    const row = await prisma.opportunity.findUnique({
      where: { id: opportunityId },
      select: { type: true },
    });
    type = row?.type ?? "PLACEMENT";
    await prisma.opportunity.delete({ where: { id: opportunityId } });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${target(type)}?error=${encodeURIComponent(error)}`);
  revalidateAdmin(target(type));
  redirect(`${target(type)}?ok=deleted`);
}