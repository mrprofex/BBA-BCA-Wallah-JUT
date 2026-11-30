import Link from "next/link";
import { Container } from "@/components/site/Container";
import { Icon } from "@/components/ui/Icon";
import { StudyIllustration } from "@/components/illustrations/StudyIllustration";

const FLOATING = [
  { icon: "book" as const, title: "Syllabus", text: "Semester-wise" },
  { icon: "file" as const, title: "PYQs", text: "Previous years" },
  { icon: "note" as const, title: "Notes", text: "Class material" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft yellow / pink / grey radial glows */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[900px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(223,174,43,0.20),transparent)]" />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-pink-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-slate-300/30 blur-3xl" />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="animate-rise inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-sm font-bold text-brand-800">
            <Icon name="spark" size={16} />
            For JUT BBA &amp; BCA Students
          </span>

          <h1 className="animate-rise mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Everything you need for your semester,{" "}
            <span className="text-gradient-gold">in one place.</span>
          </h1>

          <p className="animate-rise mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            Syllabus, PYQs, sample questions, notes, e-books, important
            questions, notices, internships and placement updates — curated for
            JUT BBA and BCA students.
          </p>

          <div className="animate-rise mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#course-semester"
              className="group inline-flex items-center gap-2 rounded-2xl bg-brand-400 px-6 py-3.5 font-bold text-slate-900 shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand-300 hover:shadow-lift"
            >
              Choose Course &amp; Semester
              <Icon
                name="arrow"
                size={18}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 rounded-2xl border border-cream-300 bg-white/80 px-6 py-3.5 font-bold text-slate-700 shadow-soft transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-800"
            >
              <Icon name="search" size={18} />
              Browse Resources
            </Link>
          </div>
        </div>

        {/* illustration with floating info cards */}
        <div className="relative mx-auto mt-12 max-w-2xl animate-rise">
          <div className="animate-float-slow">
            <StudyIllustration className="w-full" />
          </div>

          <div className="absolute -left-4 top-8 hidden animate-float rounded-2xl border border-cream-200 bg-white/90 px-4 py-3 shadow-lift backdrop-blur lg:block">
            <p className="text-xs font-bold uppercase tracking-wide text-brand-700">
              Syllabus
            </p>
            <p className="text-sm font-semibold text-slate-700">Semester-wise</p>
          </div>
          <div className="absolute -right-2 top-24 hidden animate-float-slow rounded-2xl border border-cream-200 bg-white/90 px-4 py-3 shadow-lift backdrop-blur lg:block">
            <p className="text-xs font-bold uppercase tracking-wide text-brand-700">
              PYQs
            </p>
            <p className="text-sm font-semibold text-slate-700">
              Previous years
            </p>
          </div>
          <div className="absolute bottom-2 left-10 hidden animate-float rounded-2xl border border-cream-200 bg-white/90 px-4 py-3 shadow-lift backdrop-blur lg:block">
            <p className="text-xs font-bold uppercase tracking-wide text-brand-700">
              Notes
            </p>
            <p className="text-sm font-semibold text-slate-700">
              Class material
            </p>
          </div>
        </div>

        {/* mobile floating chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 lg:hidden">
          {FLOATING.map((item) => (
            <span
              key={item.title}
              className="inline-flex items-center gap-2 rounded-full border border-cream-200 bg-white/80 px-3 py-1.5 text-sm font-semibold text-slate-600"
            >
              <Icon name={item.icon} size={16} className="text-brand-600" />
              {item.title}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}