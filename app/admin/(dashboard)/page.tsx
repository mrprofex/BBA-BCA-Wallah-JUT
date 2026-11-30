import Link from "next/link";
import {
  AdminHeader,
  StatCard,
} from "@/components/admin/AdminUI";
import { Icon, type IconName } from "@/components/ui/Icon";
import { getAdminOverview } from "@/lib/data/admin";

const QUICK_LINKS: { href: string; label: string; icon: IconName }[] = [
  { href: "/admin/subjects", label: "Subjects", icon: "book" },
  { href: "/admin/resources", label: "Resources", icon: "layers" },
  { href: "/admin/uploads", label: "Uploads", icon: "download" },
  { href: "/admin/notices", label: "Notices", icon: "note" },
];

function formatDate(value: string | null): string {
  if (!value) return "—";
  return value.slice(0, 10);
}

export default async function AdminDashboardPage() {
  const overview = await getAdminOverview();

  const stats = [
    {
      label: "Subjects",
      value: overview.subjects,
      icon: "book" as const,
    },
    {
      label: "Resources",
      value: overview.resources,
      icon: "layers" as const,
    },
    {
      label: "Notices",
      value: overview.notices,
      icon: "note" as const,
    },
    {
      label: "Opportunities",
      value: overview.placements + overview.internships,
      icon: "briefcase" as const,
    },
  ];

  return (
    <>
      <AdminHeader
        title="Dashboard"
        description="Live database totals and the most recent content changes."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Active subjects
          </p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">
            {overview.activeSubjects}
          </p>
        </div>
        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Active resources
          </p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">
            {overview.activeResources}
          </p>
        </div>
        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Active notices
          </p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">
            {overview.activeNotices}
          </p>
        </div>
        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Downloads
          </p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">
            {overview.downloads}
          </p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-slate-400">
          Quick actions
        </h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="card-surface card-hover flex items-center gap-3 p-5"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand-700">
                <Icon name={link.icon} size={20} />
              </span>
              <span className="font-bold text-slate-900">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="card-surface p-5">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-400">
            Recent resources
          </h3>
          {overview.recentResources.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">No resources yet.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {overview.recentResources.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3">
                  <span className="truncate font-semibold text-slate-800">
                    {item.title}
                  </span>
                  <span className="shrink-0 text-xs text-slate-400">
                    {formatDate(item.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card-surface p-5">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-400">
            Recent notices
          </h3>
          {overview.recentNotices.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">No notices yet.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {overview.recentNotices.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3">
                  <span className="truncate font-semibold text-slate-800">
                    {item.title}
                  </span>
                  <span className="shrink-0 text-xs text-slate-400">
                    {formatDate(item.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card-surface p-5">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-400">
            Recent downloads
          </h3>
          {overview.recentDownloads.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">No downloads recorded.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {overview.recentDownloads.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3">
                  <span className="truncate font-semibold text-slate-800">
                    {item.resourceTitle}
                  </span>
                  <span className="shrink-0 text-xs text-slate-400">
                    {formatDate(item.downloadedAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}