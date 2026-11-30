type BadgeVariant = "default" | "brand" | "featured" | "pinned" | "success";

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  default: "bg-slate-100 text-slate-600",
  brand: "bg-brand-50 text-brand-700",
  featured: "bg-amber-100 text-amber-700",
  pinned: "bg-red-100 text-red-700",
  success: "bg-emerald-100 text-emerald-700",
};

type BadgeProps = {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
};

export function Badge({
  variant = "default",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide ${VARIANT_STYLES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}