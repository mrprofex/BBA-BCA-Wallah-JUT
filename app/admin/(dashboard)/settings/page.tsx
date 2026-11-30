import { AdminHeader, InfoNote } from "@/components/admin/AdminUI";
import { getAdminOverview } from "@/lib/data/admin";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-t border-cream-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm font-semibold text-slate-500">{label}</span>
      <span className="break-all text-sm font-bold text-slate-900">{value}</span>
    </div>
  );
}

export default async function AdminSettingsPage() {
  const siteUrl = process.env.SITE_URL?.trim() || "Not set";
  const adminUser = process.env.ADMIN_USERNAME?.trim() || "admin";
  const hasSessionSecret = Boolean(
    process.env.ADMIN_SESSION_SECRET?.trim() ||
      process.env.ADMIN_PASSWORD?.trim(),
  );

  let database = "Unavailable";
  let records = 0;
  try {
    const overview = await getAdminOverview();
    database = "Connected (Neon PostgreSQL)";
    records =
      overview.subjects +
      overview.resources +
      overview.notices +
      overview.placements +
      overview.internships;
  } catch {
    database = "Connection failed";
  }

  return (
    <>
      <AdminHeader
        title="Website Settings"
        description="Environment configuration and live database status."
      />

      <div className="mb-6">
        <InfoNote>
          Site-wide settings are environment variables, not database rows.
          Change them in the deployment environment and redeploy.
        </InfoNote>
      </div>

      <div className="card-surface overflow-hidden">
        <Row label="Site name" value="BBA/BCA Wallah" />
        <Row label="Site URL" value={siteUrl} />
        <Row label="Admin username" value={adminUser} />
        <Row
          label="Session signing"
          value={hasSessionSecret ? "Configured" : "Not configured"}
        />
        <Row label="Database" value={database} />
        <Row label="Total records" value={String(records)} />
      </div>
    </>
  );
}