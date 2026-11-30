import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { socialLinks } from "@/lib/config/social";

export type SiteSettings = {
  siteName: string;
  siteUrl: string;
  announcement: string;
  whatsapp: string;
  instagram: string;
  telegram: string;
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteName: "BBA/BCA Wallah",
  siteUrl: process.env.SITE_URL?.trim() || "",
  announcement:
    "Independent student project for JUT BBA & BCA students — free.",
  whatsapp: socialLinks.whatsapp,
  instagram: socialLinks.instagram,
  telegram: socialLinks.telegram,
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
  const defaults = DEFAULT_SITE_SETTINGS;
  return {
    siteName: cleanString(input.siteName, 60) || defaults.siteName,
    siteUrl: cleanUrl(input.siteUrl) || defaults.siteUrl,
    announcement:
      cleanString(input.announcement, 200) || defaults.announcement,
    whatsapp: cleanUrl(input.whatsapp),
    instagram: cleanUrl(input.instagram),
    telegram: cleanUrl(input.telegram),
  };
}

export async function loadSiteSettings(): Promise<SiteSettings> {
  try {
    const raw = await readFile(SETTINGS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteSettings>;
    return sanitize({ ...DEFAULT_SITE_SETTINGS, ...parsed });
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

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