"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { logout } from "@/app/admin/login/actions";

type NavItem = { href: string; label: string; icon: IconName };

const GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: "grid" }],
  },
  {
    title: "Content",
    items: [
      { href: "/admin/subjects", label: "Subjects", icon: "book" },
      { href: "/admin/courses", label: "Courses & Semesters", icon: "cap" },
      { href: "/admin/resources", label: "Study Resources", icon: "layers" },
      { href: "/admin/uploads", label: "PDF Uploads", icon: "download" },
      { href: "/admin/notices", label: "Notices", icon: "note" },
    ],
  },
  {
    title: "Careers",
    items: [
      { href: "/admin/placements", label: "Placements", icon: "briefcase" },
      { href: "/admin/internships", label: "Internships", icon: "building" },
    ],
  },
  {
    title: "Settings",
    items: [
      { href: "/admin/social", label: "Social Links", icon: "spark" },
      { href: "/admin/settings", label: "Website Settings", icon: "grid" },
      { href: "/admin/account", label: "Admin Account", icon: "users" },
    ],
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-cream-200 bg-cream-100/60 lg:h-screen lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-2 px-5 py-4">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-400 text-sm font-black text-slate-900">
          BW
        </span>
        <div>
          <p className="text-sm font-extrabold leading-tight text-slate-900">
            BBA/BCA Wallah
          </p>
          <p className="text-xs font-medium text-slate-500">Admin Panel</p>
        </div>
      </div>

      <nav className="max-h-[70vh] overflow-y-auto px-3 pb-4 lg:max-h-none">
        {GROUPS.map((group) => (
          <div key={group.title} className="mt-4">
            <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
              {group.title}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors ${
                        active
                          ? "bg-brand-100 text-brand-800"
                          : "text-slate-600 hover:bg-cream-200/60 hover:text-slate-900"
                      }`}
                    >
                      <Icon name={item.icon} size={18} />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div className="mt-6 border-t border-cream-200 pt-4">
          <form action={logout}>
            <button
              type="submit"
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
            >
              Logout
            </button>
          </form>
          <Link
            href="/"
            className="mt-1 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold text-slate-500 hover:bg-cream-200/60"
          >
            ← View website
          </Link>
        </div>
      </nav>
    </aside>
  );
}