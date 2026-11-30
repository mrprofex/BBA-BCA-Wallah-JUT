import { AdminHeader, InfoNote } from "@/components/admin/AdminUI";
import { Icon } from "@/components/ui/Icon";
import { socialLinks, socialPlatforms } from "@/lib/config/social";

export default function AdminSocialPage() {
  return (
    <>
      <AdminHeader
        title="Social Links"
        description="Links shown in the announcement bar. Unconfigured platforms render muted and non-clickable."
      />

      <div className="mb-6">
        <InfoNote>
          Social URLs are configured in code at{" "}
          <code className="rounded bg-white/70 px-1.5 py-0.5 text-xs font-bold">
            lib/config/social.ts
          </code>
          . Add real URLs there; no placeholder links are used.
        </InfoNote>
      </div>

      <div className="card-surface overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-cream-100/60 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3">Platform</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">URL</th>
            </tr>
          </thead>
          <tbody>
            {socialPlatforms.map((platform) => {
              const url = socialLinks[platform.key];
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
                        url
                          ? "bg-brand-100 text-brand-800"
                          : "bg-cream-200 text-slate-500"
                      }`}
                    >
                      {url ? "Configured" : "Not configured"}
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