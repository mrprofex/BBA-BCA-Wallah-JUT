import {
  AdminHeader,
  Banner,
  Field,
  InfoNote,
  SubmitButton,
  inputClass,
} from "@/components/admin/AdminUI";
import { getRecordCounts } from "@/lib/data/admin";
import { loadSiteSettings } from "@/lib/config/site-settings";
import { socialPlatforms } from "@/lib/config/social";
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
    const counts = await getRecordCounts();
    database = "Connected (Neon PostgreSQL)";
    records =
      counts.subjects +
      counts.resources +
      counts.notices +
      counts.placements +
      counts.internships;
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

          <div className="sm:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Social links
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Turn a platform on to show its icon publicly. A platform is
              public only when it is on and has a valid URL.
            </p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {socialPlatforms.map((platform) => (
                <div
                  key={platform.key}
                  className="rounded-xl border border-cream-200 bg-white/70 p-3"
                >
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-slate-800">
                      {platform.label}
                    </span>
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-600">
                      <input
                        type="checkbox"
                        name={`visible_${platform.key}`}
                        defaultChecked={settings.socialVisible[platform.key]}
                        className="h-4 w-4 rounded border-cream-300 text-brand-500 focus:ring-brand-200"
                      />
                      {settings.socialVisible[platform.key] ? "On" : "Off"}
                    </label>
                  </div>
                  <input
                    id={platform.key}
                    name={platform.key}
                    maxLength={255}
                    defaultValue={settings[platform.key]}
                    placeholder={
                      platform.key === "whatsapp"
                        ? "https://chat.whatsapp.com/..."
                        : platform.key === "instagram"
                          ? "https://instagram.com/..."
                          : platform.key === "telegram"
                            ? "https://t.me/..."
                            : `https://${platform.key}.com/...`
                    }
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          </div>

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