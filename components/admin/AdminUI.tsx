import { Icon, type IconName } from "@/components/ui/Icon";

export function AdminHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8">
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-2 max-w-2xl text-slate-600">{description}</p>
      ) : null}
    </div>
  );
}

export function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: IconName;
}) {
  return (
    <div className="card-surface p-5">
      <div className="flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand-700">
          <Icon name={icon} size={20} />
        </span>
        <span className="text-2xl font-extrabold text-slate-900">{value}</span>
      </div>
      <p className="mt-3 text-sm font-semibold text-slate-500">{label}</p>
    </div>
  );
}

export function EmptyPanel({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-cream-300 bg-white/60 px-6 py-12 text-center">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-700">
        <Icon name="layers" size={22} />
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-800">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
        {description}
      </p>
    </div>
  );
}

export function InfoNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-brand-200 bg-brand-50/70 px-4 py-3 text-sm font-medium text-brand-800">
      {children}
    </div>
  );
}

export function PendingDbNote() {
  return (
    <InfoNote>
      Management actions are not enabled yet. The Prisma models exist but the
      Neon database has not been migrated, so no schema or data changes have
      been made. Approve the database migration to enable create/edit/delete.
    </InfoNote>
  );
}

export const inputClass =
  "w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition-colors placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-100";

export const labelClass =
  "mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500";

export function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {hint ? <p className="mt-1 text-xs text-slate-400">{hint}</p> : null}
    </div>
  );
}

export function SubmitButton({
  children,
  variant = "primary",
  confirm,
}: {
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "danger";
  confirm?: string;
}) {
  const styles = {
    primary:
      "bg-brand-400 text-slate-900 hover:bg-brand-300 shadow-soft",
    ghost:
      "border border-cream-300 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-800",
    danger:
      "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100",
  }[variant];

  return (
    <button
      type="submit"
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors ${styles}`}
      data-confirm={confirm}
    >
      {children}
    </button>
  );
}

export function Banner({
  kind,
  children,
}: {
  kind: "success" | "error";
  children: React.ReactNode;
}) {
  const styles =
    kind === "success"
      ? "border-brand-200 bg-brand-50 text-brand-800"
      : "border-red-200 bg-red-50 text-red-700";
  return (
    <div className={`mb-6 rounded-2xl border px-4 py-3 text-sm font-semibold ${styles}`}>
      {children}
    </div>
  );
}

export function StatusPill({ active }: { active: boolean }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
        active ? "bg-brand-100 text-brand-800" : "bg-cream-200 text-slate-500"
      }`}
    >
      {active ? "Active" : "Hidden"}
    </span>
  );
}

export function FormPanel({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <details className="card-surface group mb-6 overflow-hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4">
        <div>
          <p className="font-bold text-slate-900">{title}</p>
          {description ? (
            <p className="text-sm text-slate-500">{description}</p>
          ) : null}
        </div>
        <span className="text-sm font-bold text-brand-700 group-open:hidden">
          Open
        </span>
        <span className="hidden text-sm font-bold text-slate-500 group-open:inline">
          Close
        </span>
      </summary>
      <div className="border-t border-cream-200 px-5 py-5">{children}</div>
    </details>
  );
}

export function RowForm({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <details className="mt-2">
      <summary className="cursor-pointer text-sm font-bold text-brand-700">
        {title}
      </summary>
      <div className="mt-3 rounded-xl border border-cream-200 bg-cream-50/60 p-4">
        {children}
      </div>
    </details>
  );
}