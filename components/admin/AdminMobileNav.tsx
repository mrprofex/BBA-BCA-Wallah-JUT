"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import { logout } from "@/app/admin/login/actions";
import { ADMIN_NAV_GROUPS, isAdminNavActive } from "@/lib/admin/nav";

function MenuIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function AdminMobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const body = document.body;
    const scrollY = window.scrollY;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      window.removeEventListener("keydown", onKeyDown);
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Open navigation menu"
        aria-expanded={open}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-cream-300 bg-white/80 text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-800 lg:hidden"
      >
        <MenuIcon />
      </button>

      {mounted
        ? createPortal(
            <div
              className={`fixed inset-0 z-[60] overflow-hidden lg:hidden ${
                open ? "" : "pointer-events-none"
              }`}
              aria-hidden={!open}
            >
              <button
                type="button"
                tabIndex={-1}
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className={`absolute inset-0 h-full w-full bg-slate-900/45 transition-opacity duration-200 motion-reduce:transition-none ${
                  open ? "opacity-100" : "opacity-0"
                }`}
              />

              <div
                role="dialog"
                aria-modal="true"
                aria-label="Admin navigation"
                inert={!open}
                className={`absolute inset-y-0 left-0 flex h-[100dvh] w-[86%] max-w-xs flex-col bg-cream-50 shadow-lift transition-transform duration-200 ease-out motion-reduce:transition-none ${
                  open ? "translate-x-0" : "-translate-x-full"
                }`}
              >
                <div className="flex shrink-0 items-center justify-between gap-2 border-b border-cream-200 px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-400 text-xs font-black text-slate-900">
                      BW
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold leading-tight text-slate-900">
                        Admin Panel
                      </p>
                      <p className="truncate text-xs font-medium text-slate-500">
                        BBA/BCA Wallah
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close navigation menu"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-cream-300 bg-white/80 text-slate-600"
                  >
                    <CloseIcon />
                  </button>
                </div>

                <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-4">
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
                                onClick={() => setOpen(false)}
                                className={`flex min-h-[44px] items-center gap-2.5 rounded-lg px-2.5 text-sm font-semibold transition-colors ${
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
                </nav>

                <div className="shrink-0 border-t border-cream-200 p-3">
                  <form action={logout}>
                    <button
                      type="submit"
                      className="flex min-h-[44px] w-full items-center gap-2.5 rounded-lg px-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </form>
                  <Link
                    href="/"
                    prefetch
                    onClick={() => setOpen(false)}
                    className="flex min-h-[44px] items-center gap-2.5 rounded-lg px-2.5 text-sm font-semibold text-slate-500 hover:bg-cream-200/60"
                  >
                    ← View website
                  </Link>
                </div>
              </div>

              {open ? (
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="fixed right-4 top-2.5 z-[70] grid h-10 w-10 place-items-center rounded-lg border border-cream-300 bg-white/90 text-slate-700 shadow-soft lg:hidden"
                >
                  <CloseIcon />
                </button>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}