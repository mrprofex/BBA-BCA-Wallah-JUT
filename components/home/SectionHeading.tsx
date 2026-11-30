import Link from "next/link";

type Action = { href: string; label: string };

type SectionHeadingProps = {
  eyebrow?: string;
  badge?: string;
  title: string;
  description?: string;
  actions?: Action[];
};

export function SectionHeading({
  eyebrow,
  badge,
  title,
  description,
  actions,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
            {eyebrow}
          </p>
        ) : null}
        {badge ? (
          <span className="mb-2 inline-flex rounded-full bg-brand-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-brand-800">
            {badge}
          </span>
        ) : null}
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 text-slate-600">{description}</p>
        ) : null}
      </div>
      {actions && actions.length > 0 ? (
        <div className="flex flex-wrap gap-4 text-sm font-semibold text-brand-700">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="transition-colors hover:text-brand-800"
            >
              {action.label} →
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}