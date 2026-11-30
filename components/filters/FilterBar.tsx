export const controlClass =
  "w-full rounded-xl border border-cream-300 bg-white/80 px-3 py-2 text-sm text-slate-700 shadow-sm outline-none transition-colors placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-100";

export const labelClass =
  "mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500";

type FilterBarProps = {
  action: string;
  children: React.ReactNode;
  className?: string;
};

export function FilterBar({ action, children, className = "" }: FilterBarProps) {
  return (
    <form
      action={action}
      method="get"
      className={`grid grid-cols-2 gap-3 rounded-2xl border border-cream-200 bg-white/70 p-4 shadow-soft backdrop-blur sm:grid-cols-3 lg:grid-cols-6 ${className}`}
    >
      {children}
      <div className="col-span-2 flex items-end gap-2 sm:col-span-3 lg:col-span-6">
        <button
          type="submit"
          className="inline-flex items-center rounded-xl bg-brand-400 px-4 py-2 text-sm font-bold text-slate-900 transition-colors hover:bg-brand-300"
        >
          Apply Filters
        </button>
        <a
          href={action}
          className="inline-flex items-center rounded-xl border border-cream-300 bg-white/80 px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-800"
        >
          Clear
        </a>
      </div>
    </form>
  );
}