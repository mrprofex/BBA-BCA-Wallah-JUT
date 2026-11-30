import Link from "next/link";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { href: "/subjects?course=BCA&semester=1", label: "BCA Subjects" },
      { href: "/subjects?course=BBA&semester=1", label: "BBA Subjects" },
      { href: "/resources", label: "Resources" },
      { href: "/notices", label: "Notices" },
    ],
  },
  {
    title: "Careers",
    links: [
      { href: "/placements", label: "Placements" },
      { href: "/internships", label: "Internships" },
      { href: "/opportunities", label: "All Opportunities" },
    ],
  },
  {
    title: "More",
    links: [
      { href: "/about", label: "About" },
      { href: "/admin", label: "Admin" },
    ],
  },
];

export function Footer({ siteName = "BBA/BCA Wallah" }: { siteName?: string }) {
  return (
    <footer className="border-t border-cream-200 bg-cream-100/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-400 text-sm font-black text-slate-900">
              BW
            </span>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              {siteName}
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
            Academic resources, placement and internship updates for JUT BBA
            &amp; BCA students.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="text-sm font-bold text-slate-900">{column.title}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-500 transition-colors hover:text-brand-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-cream-200">
        <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-slate-400">
          © {new Date().getFullYear()} BBA/BCA Wallah — JUT. Independent
          student project. Not the official website of Jharkhand University of
          Technology.
        </div>
      </div>
    </footer>
  );
}