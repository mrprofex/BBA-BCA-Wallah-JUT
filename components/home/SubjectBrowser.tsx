import Link from "next/link";

const COURSES = ["BCA", "BBA"] as const;
const SEMESTERS = [1, 2, 3, 4, 5, 6] as const;

type SubjectBrowserProps = {
  selectedCourse?: string;
  selectedSemester?: number;
};

export function SubjectBrowser({
  selectedCourse,
  selectedSemester,
}: SubjectBrowserProps) {
  const semester = selectedSemester ?? 1;
  const course = selectedCourse ?? "BCA";

  return (
    <div className="mt-8 space-y-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {COURSES.map((c) => {
          const active = selectedCourse === c;
          return (
            <Link
              key={c}
              href={`/subjects?course=${c}&semester=${semester}`}
              prefetch
              className={`flex items-center justify-between rounded-2xl border bg-white/70 px-6 py-5 shadow-soft backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-lift ${
                active
                  ? "border-brand-300 ring-1 ring-brand-200"
                  : "border-cream-200 hover:border-brand-300"
              }`}
            >
              <div>
                <p className="text-lg font-extrabold text-slate-900">{c}</p>
                <p className="text-sm text-slate-500">
                  {c === "BCA"
                    ? "Computer Applications"
                    : "Business Administration"}
                </p>
              </div>
              <span className="text-sm font-bold text-brand-700">Select →</span>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {SEMESTERS.map((s) => {
          const active = selectedSemester === s;
          return (
            <Link
              key={s}
              href={`/subjects?course=${course}&semester=${s}`}
              prefetch
              className={`group flex flex-col items-center justify-center rounded-2xl border bg-white/70 px-4 py-6 text-center shadow-soft backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift ${
                active
                  ? "border-brand-300 ring-1 ring-brand-200"
                  : "border-cream-200"
              }`}
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Semester
              </span>
              <span className="text-2xl font-extrabold text-slate-900">{s}</span>
              <span className="mt-1 text-xs font-bold text-brand-700 group-hover:text-brand-800">
                View Subjects →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}