import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminUI";
import { Icon } from "@/components/ui/Icon";
import { courseSemesterStats } from "@/lib/data/admin";

const COURSES = [
  { code: "BCA", name: "Computer Applications" },
  { code: "BBA", name: "Business Administration" },
] as const;
const SEMESTERS = [1, 2, 3, 4, 5, 6] as const;

export default async function AdminCoursesPage() {
  const stats = await courseSemesterStats();
  const lookup = new Map(
    stats.map((row) => [`${row.course}-${row.semester}`, row]),
  );

  return (
    <>
      <AdminHeader
        title="Courses & Semesters"
        description="Live subject and resource counts per course and semester."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {COURSES.map((course) => (
          <div key={course.code} className="card-surface p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                <Icon name="cap" size={22} />
              </span>
              <div>
                <p className="text-lg font-extrabold text-slate-900">
                  {course.code}
                </p>
                <p className="text-sm text-slate-500">{course.name}</p>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              {SEMESTERS.map((semester) => {
                const row = lookup.get(`${course.code}-${semester}`);
                return (
                  <Link
                    key={semester}
                    href={`/admin/subjects?course=${course.code}&semester=${semester}`}
                    className="flex items-center justify-between rounded-xl border border-cream-200 bg-white/70 px-3 py-2 text-sm transition-colors hover:border-brand-300"
                  >
                    <span className="font-bold text-slate-700">
                      Semester {semester}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {row ? `${row.subjects} subjects · ${row.resources} resources` : "No content"}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}