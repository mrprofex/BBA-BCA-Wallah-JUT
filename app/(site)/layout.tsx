import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { loadSiteSettings, socialValues } from "@/lib/config/site-settings";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await loadSiteSettings();

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        siteName={settings.siteName}
        announcement={settings.announcement}
        social={socialValues(settings)}
      />
      <main className="flex-1">{children}</main>
      <Footer siteName={settings.siteName} />
    </div>
  );
}