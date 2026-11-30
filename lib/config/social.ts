// Central social media configuration.
// Empty string = not configured (icon is muted and non-clickable on the site).
export const socialLinks = {
  whatsapp: "",
  instagram: "",
  facebook: "",
  telegram: "",
  youtube: "",
  tiktok: "",
  linkedin: "",
  x: "",
  pinterest: "",
  discord: "",
  github: "",
  snapchat: "",
  threads: "",
} as const;

export type SocialPlatform = keyof typeof socialLinks;

export const socialPlatforms: {
  key: SocialPlatform;
  label: string;
}[] = [
  { key: "whatsapp", label: "WhatsApp" },
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "telegram", label: "Telegram" },
  { key: "youtube", label: "YouTube" },
  { key: "tiktok", label: "TikTok" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "x", label: "X (Twitter)" },
  { key: "pinterest", label: "Pinterest" },
  { key: "discord", label: "Discord" },
  { key: "github", label: "GitHub" },
  { key: "snapchat", label: "Snapchat" },
  { key: "threads", label: "Threads" },
];

export type SocialLinkMap = Record<SocialPlatform, string>;

export const emptySocialLinks: SocialLinkMap = {
  whatsapp: "",
  instagram: "",
  facebook: "",
  telegram: "",
  youtube: "",
  tiktok: "",
  linkedin: "",
  x: "",
  pinterest: "",
  discord: "",
  github: "",
  snapchat: "",
  threads: "",
};