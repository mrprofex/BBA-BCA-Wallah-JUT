import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

type OpportunityCardProps = {
  type: string;
  role: string;
  company: string;
  location?: string | null;
  batch?: string | null;
  eligibleCourses?: string | null;
  deadline?: string | null;
  description?: string | null;
  featured?: boolean;
  detailHref: string;
  applyUrl?: string | null;
};

export function OpportunityCard({
  type,
  role,
  company,
  location,
  batch,
  eligibleCourses,
  deadline,
  description,
  featured,
  detailHref,
  applyUrl,
}: OpportunityCardProps) {
  return (
    <article className="flex flex-col rounded-2xl border border-cream-200 bg-white/70 p-6 shadow-soft backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="brand">{type}</Badge>
        {featured ? <Badge variant="featured">Featured</Badge> : null}
      </div>
      <h3 className="mt-3 text-lg font-bold text-slate-900">
        <Link href={detailHref} className="hover:text-brand-700">
          {role}
        </Link>
      </h3>
      <p className="text-sm font-semibold text-slate-600">{company}</p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
        {location ? <span>{location}</span> : null}
        {batch ? <span>Batch: {batch}</span> : null}
        {eligibleCourses ? <span>Courses: {eligibleCourses}</span> : null}
        {deadline ? <span>Deadline: {deadline}</span> : null}
      </div>
      {description ? (
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {description}
        </p>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href={detailHref}
          className="inline-flex items-center rounded-xl border border-cream-300 bg-white/80 px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-800"
        >
          View Details
        </Link>
        {applyUrl ? (
          <a
            href={applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-xl bg-brand-400 px-4 py-2 text-sm font-bold text-slate-900 transition-colors hover:bg-brand-300"
          >
            Apply Now
          </a>
        ) : null}
      </div>
    </article>
  );
}