import { requireAdmin } from "@/lib/auth/session";
import { Sidebar } from "@/components/admin/Sidebar";
import { AdminMobileNav } from "@/components/admin/AdminMobileNav";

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
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-8 lg:px-10">
            <div className="flex items-center gap-2">
              <span className="hidden h-8 w-8 place-items-center rounded-lg bg-brand-400 text-xs font-black text-slate-900 sm:grid">
                BW
              </span>
              <p className="text-sm font-extrabold tracking-tight text-slate-900">
                Admin Panel
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden rounded-full border border-cream-200 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-500 sm:inline">
                JUT BBA &amp; BCA
              </span>
              <AdminMobileNav />
            </div>
          </div>
        </header>
        <div className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
          {children}
        </div>
      </div>
    </div>
  );
}