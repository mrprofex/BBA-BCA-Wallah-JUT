import { cache } from "react";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  emptySocialLinks,
  socialLinks,
  socialPlatforms,
  type SocialLinkMap,
  type SocialPlatform,
} from "@/lib/config/social";

export type SiteSettings = {
  siteName: string;
  siteUrl: string;
  announcement: string;
} & SocialLinkMap;

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteName: "BBA/BCA Wallah",
  siteUrl: process.env.SITE_URL?.trim() || "",
  announcement:
    "Independent student project for JUT BBA & BCA students — free.",
  ...socialLinks,
};

const SETTINGS_DIR = path.join(process.cwd(), "data");
const SETTINGS_FILE = path.join(SETTINGS_DIR, "site-settings.json");

function cleanString(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function cleanUrl(value: unknown): string {
  const text = cleanString(value, 255);
  if (!text) return "";
  return /^https?:\/\//i.test(text) ? text : "";
}

function sanitize(input: Partial<SiteSettings>): SiteSettings {
  const social = { ...emptySocialLinks };
  for (const platform of socialPlatforms) {
    social[platform.key] = cleanUrl(input[platform.key]);
  }

  return {
    siteName: cleanString(input.siteName, 60) || DEFAULT_SITE_SETTINGS.siteName,
    siteUrl: cleanUrl(input.siteUrl) || DEFAULT_SITE_SETTINGS.siteUrl,
    announcement:
      cleanString(input.announcement, 200) ||
      DEFAULT_SITE_SETTINGS.announcement,
    ...social,
  };
}

export const loadSiteSettings = cache(async (): Promise<SiteSettings> => {
  try {
    const raw = await readFile(SETTINGS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteSettings>;
    return sanitize({ ...DEFAULT_SITE_SETTINGS, ...parsed });
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
});

export async function saveSiteSettings(
  patch: Partial<SiteSettings>,
): Promise<SiteSettings> {
  const current = await loadSiteSettings();
  const next = sanitize({ ...current, ...patch });

  await mkdir(SETTINGS_DIR, { recursive: true });
  const tempFile = `${SETTINGS_FILE}.tmp`;
  await writeFile(tempFile, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  await rename(tempFile, SETTINGS_FILE);

  return next;
}

export function socialValues(settings: SiteSettings): SocialLinkMap {
  const social = { ...emptySocialLinks };
  for (const platform of socialPlatforms) {
    social[platform.key] = settings[platform.key];
  }
  return social;
}

export type { SocialPlatform };