// Central social media configuration. Add real URLs here later.
// Empty string = not configured (icons render muted, non-clickable).
export const socialLinks = {
  whatsapp: "",
  instagram: "",
  telegram: "",
} as const;

export type SocialPlatform = keyof typeof socialLinks;

export const socialPlatforms: {
  key: SocialPlatform;
  label: string;
}[] = [
  { key: "whatsapp", label: "WhatsApp" },
  { key: "instagram", label: "Instagram" },
  { key: "telegram", label: "Telegram" },
];