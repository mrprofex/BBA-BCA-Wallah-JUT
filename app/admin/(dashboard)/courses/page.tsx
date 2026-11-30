import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminUI";
import { Icon } from "@/components/ui/Icon";

const COURSES = [
  { code: "BCA", name: "Computer Applications" },
  { code: "BBA", name: "Business Administration" },
] as const;
const SEMESTERS = [1, 2, 3, 4, 5, 6] as const;

export default function AdminCoursesPage() {
  return (
    <>
      <AdminHeader
        title="Courses & Semesters"
        description="Courses and semesters available for navigation."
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
            <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {SEMESTERS.map((semester) => (
                <Link
                  key={semester}
                  href={`/admin/subjects?course=${course.code}&semester=${semester}`}
                  className="rounded-xl border border-cream-200 bg-white/70 py-2 text-center text-sm font-bold text-slate-700 hover:border-brand-300 hover:text-brand-800"
                >
                  S{semester}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}