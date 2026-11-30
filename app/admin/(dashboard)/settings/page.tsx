import {
  AdminHeader,
  Banner,
  Field,
  InfoNote,
  SubmitButton,
  inputClass,
} from "@/components/admin/AdminUI";
import { getAdminOverview } from "@/lib/data/admin";
import { loadSiteSettings } from "@/lib/config/site-settings";
import { getParam, type SearchParams } from "@/lib/params";
import { saveSettings } from "./actions";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-t border-cream-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm font-semibold text-slate-500">{label}</span>
      <span className="break-all text-sm font-bold text-slate-900">{value}</span>
    </div>
  );
}

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const error = getParam(params, "error");
  const ok = getParam(params, "ok");
  const settings = await loadSiteSettings();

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
        description="Edit the site name, announcement text and social links. Changes apply to the public website immediately."
      />

      {error ? <Banner kind="error">{error}</Banner> : null}
      {ok ? <Banner kind="success">Settings saved.</Banner> : null}

      <div className="card-surface mb-6 p-5 sm:p-6">
        <form action={saveSettings} className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Site name"
            htmlFor="siteName"
            hint="Shown in the header and footer."
          >
            <input
              id="siteName"
              name="siteName"
              required
              maxLength={60}
              defaultValue={settings.siteName}
              className={inputClass}
            />
          </Field>

          <Field
            label="Site URL"
            htmlFor="siteUrl"
            hint="Optional. Must start with http(s)://."
          >
            <input
              id="siteUrl"
              name="siteUrl"
              maxLength={255}
              defaultValue={settings.siteUrl}
              placeholder="https://your-domain.com"
              className={inputClass}
            />
          </Field>

          <div className="sm:col-span-2">
            <Field
              label="Announcement text"
              htmlFor="announcement"
              hint="Shown in the bar at the top of every public page."
            >
              <textarea
                id="announcement"
                name="announcement"
                rows={2}
                maxLength={200}
                defaultValue={settings.announcement}
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="WhatsApp URL" htmlFor="whatsapp">
            <input
              id="whatsapp"
              name="whatsapp"
              maxLength={255}
              defaultValue={settings.whatsapp}
              placeholder="https://chat.whatsapp.com/..."
              className={inputClass}
            />
          </Field>

          <Field label="Instagram URL" htmlFor="instagram">
            <input
              id="instagram"
              name="instagram"
              maxLength={255}
              defaultValue={settings.instagram}
              placeholder="https://instagram.com/..."
              className={inputClass}
            />
          </Field>

          <Field label="Telegram URL" htmlFor="telegram">
            <input
              id="telegram"
              name="telegram"
              maxLength={255}
              defaultValue={settings.telegram}
              placeholder="https://t.me/..."
              className={inputClass}
            />
          </Field>

          <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-end">
            <SubmitButton>Save settings</SubmitButton>
          </div>
        </form>
      </div>

      <div className="mb-6">
        <InfoNote>
          Settings are stored in a local configuration file and override the
          environment defaults. Environment variables and database tables are
          not modified.
        </InfoNote>
      </div>

      <div className="card-surface overflow-hidden">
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