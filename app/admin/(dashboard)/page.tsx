import Link from "next/link";
import {
  AdminHeader,
  StatCard,
  PendingDbNote,
} from "@/components/admin/AdminUI";
import { Icon } from "@/components/ui/Icon";
import {
  getNotices,
  getOpportunities,
  getResources,
  subjects,
} from "@/lib/data/academic";

const QUICK_LINKS = [
  { href: "/admin/subjects", label: "Subjects", icon: "book" as const },
  { href: "/admin/resources", label: "Resources", icon: "layers" as const },
  { href: "/admin/uploads", label: "Uploads", icon: "download" as const },
  { href: "/admin/notices", label: "Notices", icon: "note" as const },
];

export default function AdminDashboardPage() {
  const stats = [
    { label: "Subjects", value: subjects.length, icon: "book" as const },
    { label: "Resources", value: getResources().length, icon: "layers" as const },
    { label: "Notices", value: getNotices().length, icon: "note" as const },
    {
      label: "Opportunities",
      value: getOpportunities().length,
      icon: "briefcase" as const,
    },
  ];

  return (
    <>
      <AdminHeader
        title="Dashboard"
        description="Overview of academic content, notices and career opportunities."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="mt-8">
        <PendingDbNote />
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
    </>
  );
}