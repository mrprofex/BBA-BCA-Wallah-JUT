import { Icon } from "@/components/ui/Icon";
import { socialPlatforms } from "@/lib/config/social";

export type SocialLinks = {
  whatsapp: string;
  instagram: string;
  telegram: string;
};

export function AnnouncementBar({
  announcement,
  social,
}: {
  announcement: string;
  social: SocialLinks;
}) {
  return (
    <div className="bg-slate-900 text-cream-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="flex items-center justify-center gap-2 text-center text-xs font-medium sm:justify-start sm:text-sm">
          <Icon name="spark" size={14} className="shrink-0 text-brand-400" />
          <span>{announcement}</span>
        </p>

        <div className="flex items-center justify-center gap-1 sm:justify-end">
          {socialPlatforms.map((platform) => {
            const url = social[platform.key];
            if (url) {
              return (
                <a
                  key={platform.key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={platform.label}
                  title={platform.label}
                  className="grid h-8 w-8 place-items-center rounded-lg text-cream-100 transition-colors hover:bg-white/10 hover:text-brand-300"
                >
                  <Icon name={platform.key} size={18} />
                </a>
              );
            }
            return (
              <span
                key={platform.key}
                aria-hidden="true"
                title={`${platform.label} (not configured)`}
                className="grid h-8 w-8 cursor-not-allowed place-items-center rounded-lg text-cream-100/35"
              >
                <Icon name={platform.key} size={18} />
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}