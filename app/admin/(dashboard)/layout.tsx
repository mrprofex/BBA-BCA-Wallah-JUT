import { requireAdmin } from "@/lib/auth/session";
import { Sidebar } from "@/components/admin/Sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-cream-50 lg:grid lg:grid-cols-[264px_1fr]">
      <Sidebar />
      <div className="flex min-h-screen min-w-0 flex-col">
        <header className="sticky top-0 z-30 border-b border-cream-200 bg-cream-50/90 backdrop-blur">
          <div className="flex items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-10">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-400 text-xs font-black text-slate-900">
                BW
              </span>
              <p className="text-sm font-extrabold tracking-tight text-slate-900">
                Admin Panel
              </p>
            </div>
            <span className="hidden rounded-full border border-cream-200 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-500 sm:inline">
              JUT BBA &amp; BCA
            </span>
          </div>
        </header>
        <div className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-10">{children}</div>
      </div>
    </div>
  );
}