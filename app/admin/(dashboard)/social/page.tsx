import Link from "next/link";
import { AdminHeader, InfoNote } from "@/components/admin/AdminUI";
import { Icon } from "@/components/ui/Icon";
import { socialPlatforms } from "@/lib/config/social";
import { loadSiteSettings } from "@/lib/config/site-settings";

export default async function AdminSocialPage() {
  const settings = await loadSiteSettings();

  return (
    <>
      <AdminHeader
        title="Social Links"
        description="Links shown in the announcement bar. A platform is public only when it is switched on and has a valid URL."
      />

      <div className="mb-6">
        <InfoNote>
          Edit URLs and visibility in{" "}
          <Link
            href="/admin/settings"
            className="font-bold underline decoration-brand-400 decoration-2 underline-offset-2"
          >
            Website Settings
          </Link>
          . Changes appear on the public site immediately.
        </InfoNote>
      </div>

      <div className="card-surface overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-cream-100/60 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3">Platform</th>
              <th className="px-5 py-3">Visibility</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">URL</th>
            </tr>
          </thead>
          <tbody>
            {socialPlatforms.map((platform) => {
              const url = settings[platform.key];
              const visible = settings.socialVisible[platform.key];
              const live = visible && Boolean(url);
              return (
                <tr key={platform.key} className="border-t border-cream-200">
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-2 font-semibold text-slate-900">
                      <Icon name={platform.key} size={18} />
                      {platform.label}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        visible
                          ? "bg-brand-100 text-brand-800"
                          : "bg-cream-200 text-slate-500"
                      }`}
                    >
                      {visible ? "On" : "Off"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        live
                          ? "bg-brand-100 text-brand-800"
                          : "bg-cream-200 text-slate-500"
                      }`}
                    >
                      {live ? "Public" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-500">
                    {url ? (
                      <span className="break-all">{url}</span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}