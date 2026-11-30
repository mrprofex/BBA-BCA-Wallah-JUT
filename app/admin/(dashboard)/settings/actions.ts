"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { FormError, flag, messageOf, text } from "@/lib/admin/forms";
import { saveSiteSettings, type SocialVisibility } from "@/lib/config/site-settings";
import { socialPlatforms } from "@/lib/config/social";

const REDIRECT = "/admin/settings";

function optionalUrl(formData: FormData, key: string, label: string): string {
  const value = text(formData, key, { max: 255, label });
  if (!value) return "";
  if (!/^https?:\/\//i.test(value)) {
    throw new FormError(`${label} must start with http(s)://.`);
  }
  return value;
}

export async function saveSettings(formData: FormData): Promise<void> {
  await requireAdmin();
  let error: string | null = null;

  try {
    const siteName = text(formData, "siteName", {
      required: true,
      max: 60,
      label: "Site name",
    });
    if (!siteName) throw new Error("Site name is required.");

    const social: Record<string, string> = {};
    const socialVisible = {} as SocialVisibility;
    for (const platform of socialPlatforms) {
      social[platform.key] = optionalUrl(
        formData,
        platform.key,
        `${platform.label} URL`,
      );
      socialVisible[platform.key] = flag(formData, `visible_${platform.key}`);
    }

    await saveSiteSettings({
      siteName,
      siteUrl: optionalUrl(formData, "siteUrl", "Site URL"),
      announcement:
        text(formData, "announcement", {
          max: 200,
          label: "Announcement",
        }) ?? undefined,
      ...social,
      socialVisible,
    });
  } catch (cause) {
    error = messageOf(cause);
  }

  if (error) redirect(`${REDIRECT}?error=${encodeURIComponent(error)}`);
  revalidatePath("/", "layout");
  revalidatePath(REDIRECT);
  redirect(`${REDIRECT}?ok=saved`);
}