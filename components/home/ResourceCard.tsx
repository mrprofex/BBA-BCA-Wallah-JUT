import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

type ResourceCardProps = {
  title: string;
  type: string;
  course: string;
  semester: number;
  subjectName?: string | null;
  description?: string | null;
  downloads: number;
  featured?: boolean;
  detailHref: string;
  downloadHref?: string | null;
};

export function ResourceCard({
  title,
  type,
  course,
  semester,
  subjectName,
  description,
  downloads,
  featured,
  detailHref,
  downloadHref,
}: ResourceCardProps) {
  return (
    <article
      className={`flex flex-col rounded-2xl border bg-white/70 p-6 shadow-soft backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-lift ${
        featured ? "border-amber-300" : "border-cream-200 hover:border-brand-200"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        {featured ? <Badge variant="featured">Featured</Badge> : null}
        <Badge variant="brand">{type}</Badge>
      </div>
      <h3 className="mt-3 text-lg font-bold text-slate-900">
        <Link href={detailHref} className="hover:text-brand-700">
          {title}
        </Link>
      </h3>
      <p className="mt-1 text-sm font-medium text-slate-500">
        {course} • Semester {semester}
      </p>
      {subjectName ? (
        <p className="text-sm text-slate-500">Subject: {subjectName}</p>
      ) : null}
      {description ? (
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {description}
        </p>
      ) : null}
      <p className="mt-4 text-xs font-medium text-slate-400">
        {downloads} downloads
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href={detailHref}
          className="inline-flex items-center rounded-xl border border-cream-300 bg-white/80 px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-800"
        >
          View Details
        </Link>
        {downloadHref ? (
          <Link
            href={downloadHref}
            className="inline-flex items-center rounded-xl bg-brand-400 px-4 py-2 text-sm font-bold text-slate-900 transition-colors hover:bg-brand-300"
          >
            Download / Open
          </Link>
        ) : null}
      </div>
    </article>
  );
}