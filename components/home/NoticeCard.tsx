import { Badge } from "@/components/ui/Badge";

type NoticeCardProps = {
  title: string;
  content?: string | null;
  category?: string | null;
  noticeDate?: string | null;
  pinned?: boolean;
  externalUrl?: string | null;
};

export function NoticeCard({
  title,
  content,
  category,
  noticeDate,
  pinned,
  externalUrl,
}: NoticeCardProps) {
  return (
    <article
      className={`rounded-2xl border bg-white/70 p-6 shadow-soft backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-lift ${
        pinned ? "border-red-200" : "border-cream-200 hover:border-brand-200"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        {pinned ? <Badge variant="pinned">Pinned</Badge> : null}
        <Badge>{category?.trim() || "Notice"}</Badge>
      </div>
      <h3 className="mt-3 text-lg font-bold text-slate-900">{title}</h3>
      {content ? (
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{content}</p>
      ) : null}
      <div className="mt-4 flex items-center justify-between">
        {externalUrl ? (
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            View details →
          </a>
        ) : (
          <span />
        )}
        {noticeDate ? (
          <span className="text-xs font-medium text-slate-400">
            {noticeDate}
          </span>
        ) : null}
      </div>
    </article>
  );
}