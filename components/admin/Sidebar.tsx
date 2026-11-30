"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { logout } from "@/app/admin/login/actions";
import { ADMIN_NAV_GROUPS, isAdminNavActive } from "@/lib/admin/nav";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden border-r border-cream-200 bg-cream-100/60 lg:block lg:h-screen">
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

      <nav className="max-h-[calc(100vh-4rem)] overflow-y-auto px-3 pb-4">
        {ADMIN_NAV_GROUPS.map((group) => (
          <div key={group.title} className="mt-4">
            <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
              {group.title}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = isAdminNavActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      prefetch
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
            prefetch
            className="mt-1 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold text-slate-500 hover:bg-cream-200/60"
          >
            ← View website
          </Link>
        </div>
      </nav>
    </aside>
  );
}