import { Icon } from "@/components/ui/Icon";
import {
  socialPlatforms,
  type SocialLinkMap,
  type SocialVisibility,
} from "@/lib/config/social";

export function AnnouncementBar({
  announcement,
  social,
  socialVisible,
}: {
  announcement: string;
  social: SocialLinkMap;
  socialVisible: SocialVisibility;
}) {
  const visible = socialPlatforms.filter(
    (platform) => socialVisible[platform.key] && Boolean(social[platform.key]),
  );

  return (
    <div className="bg-slate-900 text-cream-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="flex items-center justify-center gap-2 text-center text-xs font-medium sm:justify-start sm:text-sm">
          <Icon name="spark" size={14} className="shrink-0 text-brand-400" />
          <span>{announcement}</span>
        </p>

        {visible.length > 0 ? (
          <div className="flex items-center justify-center gap-1 sm:justify-end">
            {visible.map((platform) => (
              <a
                key={platform.key}
                href={social[platform.key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${platform.label} (opens in a new tab)`}
                title={platform.label}
                className="grid h-8 w-8 place-items-center rounded-lg text-cream-100 transition-colors hover:bg-white/10 hover:text-brand-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300"
              >
                <Icon name={platform.key} size={18} />
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}