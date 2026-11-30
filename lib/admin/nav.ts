import type { IconName } from "@/components/ui/Icon";

export type AdminNavItem = { href: string; label: string; icon: IconName };

export const ADMIN_NAV_GROUPS: { title: string; items: AdminNavItem[] }[] = [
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

export function isAdminNavActive(pathname: string, href: string): boolean {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}