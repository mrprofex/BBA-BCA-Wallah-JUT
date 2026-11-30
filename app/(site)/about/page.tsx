import { Container } from "@/components/site/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { Icon, type IconName } from "@/components/ui/Icon";
import { StudyIllustration } from "@/components/illustrations/StudyIllustration";

const VALUES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "layers",
    title: "Semester-wise",
    text: "Resources organized by course and semester for quick access.",
  },
  {
    icon: "file",
    title: "Exam-focused",
    text: "Syllabus, notes, PYQs and important questions together.",
  },
  {
    icon: "briefcase",
    title: "Career-aware",
    text: "Placements and internships with clear eligibility.",
  },
  {
    icon: "users",
    title: "Student-first",
    text: "Free to use, no student login required.",
  },
];

const STEPS = [
  { step: "01", title: "Choose course", text: "Select BCA or BBA." },
  { step: "02", title: "Pick semester", text: "Jump to your semester." },
  { step: "03", title: "Open a subject", text: "Browse its study material." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="About"
        title="About BBA/BCA Wallah — JUT"
        description="An independent, student-focused platform for BBA and BCA learners under Jharkhand University of Technology, Ranchi."
      />

      <section className="bg-cream-50/40">
        <Container className="grid items-center gap-12 py-14 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Built to keep your semester in one place
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate-600">
              <p>
                BBA/BCA Wallah organizes semester-wise academic resources, exam
                material, notices, career guidance, internships and placement
                updates for BBA and BCA students.
              </p>
              <p>
                The goal is simple: everything a student needs for their
                semester — from syllabus and notes to previous year questions
                and important announcements — in one clean, easy-to-use place.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-cream-200 bg-white/70 p-4"
                >
                  <p className="text-xs font-black text-brand-600">
                    {item.step}
                  </p>
                  <p className="mt-1 font-bold text-slate-900">{item.title}</p>
                  <p className="text-sm text-slate-500">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-float-slow">
            <StudyIllustration className="w-full" />
          </div>
        </Container>
      </section>

      <section className="border-y border-cream-200/70 bg-cream-100/40">
        <Container className="py-14">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => (
              <div key={value.title} className="card-surface card-hover p-6">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                  <Icon name={value.icon} size={22} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {value.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {value.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <p className="text-sm font-semibold text-amber-800">
              Disclaimer: This is an independent student project and is not the
              official website of Jharkhand University of Technology.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}