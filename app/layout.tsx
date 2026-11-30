import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "BBA/BCA Wallah — JUT",
  description:
    "Academic resources, notices, placements and internships for JUT BBA and BCA students.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen bg-cream-50 text-slate-900 antialiased">
        <div className="pointer-events-none fixed inset-0 -z-20 bg-grid" />
        <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-hero-glow" />
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}