import Link from "next/link";
import { Container } from "@/components/site/Container";
import { Hero } from "@/components/home/Hero";
import { SectionHeading } from "@/components/home/SectionHeading";
import { SubjectBrowser } from "@/components/home/SubjectBrowser";
import { EmptyState } from "@/components/home/EmptyState";
import { Icon, type IconName } from "@/components/ui/Icon";
import { getNotices, getOpportunities, getResources } from "@/lib/data/academic";

const FEATURES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "layers",
    title: "Semester-wise",
    text: "Everything organized by course and semester, so you find the right material fast.",
  },
  {
    icon: "file",
    title: "Exam ready",
    text: "Syllabus, notes, PYQs and important questions in one place.",
  },
  {
    icon: "briefcase",
    title: "Career updates",
    text: "Placements and internships with eligibility and deadlines.",
  },
  {
    icon: "spark",
    title: "Free & open",
    text: "No student login. Built by students, for students.",
  },
];

const QUICK_LINKS: { icon: IconName; label: string; href: string }[] = [
  { icon: "book", label: "Notes", href: "/resources?type=NOTES" },
  { icon: "file", label: "PYQs", href: "/resources?type=PYQ" },
  { icon: "note", label: "E-Books", href: "/resources?type=EBOOK" },
];

export default async function Home() {
  const [resources, notices, opportunities] = await Promise.all([
    getResources(),
    getNotices(),
    getOpportunities(),
  ]);
  const pinned = notices.filter((notice) => notice.pinned);

  return (
    <>
      <Hero />

      {/* Feature strip */}
      <section className="border-y border-cream-200/70 bg-cream-100/40">
        <Container className="py-14">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="card-surface card-hover p-6"
              >
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                  <Icon name={feature.icon} size={22} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Course & semester */}
      <section id="course-semester" className="bg-cream-50/40">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Start here"
            title="Choose Course & Semester"
            description="Pick your programme and semester to browse subjects and their study material."
          />
          <SubjectBrowser />
        </Container>
      </section>

      {/* Featured resources spotlight */}
      <section className="border-y border-cream-200/70 bg-cream-100/40">
        <Container className="py-16">
          <div className="grid items-stretch gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="card-surface relative overflow-hidden p-8 sm:p-10">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-200/40 blur-2xl" />
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-800">
                <Icon name="spark" size={14} /> Featured
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {resources.length > 0
                  ? "Featured Resources"
                  : "Your resource library is being prepared"}
              </h2>
              <p className="mt-3 max-w-lg text-slate-600">
                {resources.length > 0
                  ? "Hand-picked notes, papers and e-books for your semester."
                  : "Featured notes, previous year questions and e-books will appear here once the administrator adds them."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/resources"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-brand-400 px-5 py-3 font-bold text-slate-900 shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand-300 hover:shadow-lift"
                >
                  Browse all resources
                  <Icon
                    name="arrow"
                    size={18}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {QUICK_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="card-surface card-hover flex items-center gap-4 p-5"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon name={link.icon} size={22} />
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">{link.label}</p>
                    <p className="text-sm text-slate-500">Browse collection</p>
                  </div>
                  <Icon
                    name="arrow"
                    size={18}
                    className="ml-auto text-brand-600"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Notices */}
      <section className="bg-cream-50/40">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Stay updated"
            title="Notices & Announcements"
            actions={[{ href: "/notices", label: "View all notices" }]}
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-3xl border border-brand-200 bg-brand-50/70 p-6">
              <div className="flex items-center gap-2 text-brand-800">
                <Icon name="pin" size={18} />
                <span className="text-sm font-bold uppercase tracking-wide">
                  Pinned
                </span>
              </div>
              {pinned.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {pinned.slice(0, 3).map((notice) => (
                    <li key={notice.id} className="rounded-2xl bg-white/80 p-4">
                      <p className="font-bold text-slate-900">{notice.title}</p>
                      {notice.noticeDate ? (
                        <p className="text-xs text-slate-500">
                          {notice.noticeDate}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-slate-600">
                  No pinned notices yet. Important announcements will be
                  highlighted here.
                </p>
              )}
            </div>

            <div className="card-surface p-6">
              {notices.length > 0 ? (
                <ul className="divide-y divide-cream-200">
                  {notices.slice(0, 4).map((notice) => (
                    <li key={notice.id} className="flex items-start gap-4 py-4">
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                        <Icon name="note" size={18} />
                      </span>
                      <div>
                        <p className="font-semibold text-slate-900">
                          {notice.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {notice.category?.trim() || "Notice"}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState
                  title="No notices yet"
                  description="University updates and exam notices will appear here once added."
                />
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Careers */}
      <section className="border-y border-cream-200/70 bg-cream-100/40">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Career"
            title="Placements & Internships"
            description="Opportunities for BBA and BCA students, with eligibility and deadlines."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: "briefcase" as const,
                title: "Placements",
                text: "Full-time roles and graduate hiring updates.",
                href: "/placements",
              },
              {
                icon: "building" as const,
                title: "Internships",
                text: "Training programs and student internships.",
                href: "/internships",
              },
            ].map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="card-surface card-hover group flex items-center justify-between p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                    <Icon name={card.icon} size={24} />
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{card.text}</p>
                    <p className="mt-2 text-sm font-semibold text-brand-700">
                      {opportunities.length} open
                    </p>
                  </div>
                </div>
                <Icon
                  name="arrow"
                  size={22}
                  className="text-brand-600 transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA band */}
      <section className="bg-cream-50/40">
        <Container className="py-16">
          <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-10 text-white sm:p-14">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-400/30 blur-3xl" />
            <div className="relative max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">
                Get started
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to find your{" "}
                <span className="text-gradient-gold">semester material?</span>
              </h2>
              <p className="mt-3 text-slate-300">
                Start with your course and semester — everything else is one
                click away.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#course-semester"
                  className="inline-flex items-center gap-2 rounded-2xl bg-brand-400 px-5 py-3 font-bold text-slate-900 transition-all hover:-translate-y-0.5 hover:bg-brand-300"
                >
                  Get started
                  <Icon name="arrow" size={18} />
                </a>
                <Link
                  href="/about"
                  className="inline-flex items-center rounded-2xl border border-white/20 px-5 py-3 font-bold text-white transition-colors hover:bg-white/10"
                >
                  About the project
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}