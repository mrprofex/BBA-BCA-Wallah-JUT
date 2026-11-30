"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import {
  allSocialVisible,
  emptySocialLinks,
  type SocialLinkMap,
  type SocialVisibility,
} from "@/lib/config/social";
import { Icon } from "@/components/ui/Icon";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/resources", label: "Resources" },
  { href: "/notices", label: "Notices" },
  { href: "/placements", label: "Placements" },
  { href: "/internships", label: "Internships" },
  { href: "/about", label: "About" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({
  siteName = "BBA/BCA Wallah",
  announcement = "Independent student project for JUT BBA & BCA students — free.",
  social = emptySocialLinks,
  socialVisible = allSocialVisible,
}: {
  siteName?: string;
  announcement?: string;
  social?: SocialLinkMap;
  socialVisible?: SocialVisibility;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cream-200/80 bg-cream-50/85 backdrop-blur-md">
      <AnnouncementBar
        announcement={announcement}
        social={social}
        socialVisible={socialVisible}
      />
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
        <Link
          href="/"
          prefetch
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-400 text-sm font-black text-slate-900 shadow-soft">
            BW
          </span>
          <span>{siteName}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                className={`relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "text-brand-800"
                    : "text-slate-600 hover:bg-cream-100 hover:text-slate-900"
                }`}
              >
                {link.label}
                {active ? (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-400" />
                ) : null}
              </Link>
            );
          })}
          <Link
            href="/admin"
            prefetch
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-cream-300 bg-white/70 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-800"
          >
            Admin
            <Icon name="arrow" size={14} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-lg border border-cream-300 bg-white/70 text-slate-700 md:hidden"
        >
          <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {open ? (
        <div className="border-t border-cream-200 bg-cream-50 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-brand-100 text-brand-800"
                      : "text-slate-600 hover:bg-cream-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/admin"
              prefetch
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-cream-100"
            >
              Admin
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}