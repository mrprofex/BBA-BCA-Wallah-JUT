import { Container } from "@/components/site/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { SubjectBrowser } from "@/components/home/SubjectBrowser";
import { EmptyState } from "@/components/home/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { getParam, type SearchParams } from "@/lib/params";
import { getSubjects } from "@/lib/data/academic";
import type { Course } from "@/lib/types";

export default async function SubjectsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const courseParam = getParam(params, "course");
  const course: Course | undefined =
    courseParam === "BCA" || courseParam === "BBA" ? courseParam : undefined;
  const semesterParam = getParam(params, "semester");
  const semester =
    semesterParam && /^[1-6]$/.test(semesterParam)
      ? Number(semesterParam)
      : undefined;

  const subjects =
    course && semester ? await getSubjects(course, semester) : [];

  return (
    <>
      <PageHeader
        badge="Subjects"
        title="Browse Subjects"
        description="Select your course and semester, then open a subject to see its syllabus, notes, PYQs and more."
      />

      <section className="bg-cream-100/40">
        <Container className="py-12">
          <SubjectBrowser
            selectedCourse={course}
            selectedSemester={semester}
          />
        </Container>
      </section>

      <section className="bg-cream-50/40">
        <Container className="py-12">
          {course && semester ? (
            <>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
                    {course} • Semester {semester}
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
                    Subjects
                  </h2>
                </div>
                <span className="rounded-full border border-cream-200 bg-white/70 px-3 py-1 text-sm font-medium text-slate-500">
                  {subjects.length} subject(s)
                </span>
              </div>

              <div className="mt-8">
                {subjects.length === 0 ? (
                  <EmptyState
                    title="No subjects added yet"
                    description="The administrator can add subjects from the admin dashboard. Subjects will appear here once available."
                  />
                ) : (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {subjects.map((subject) => (
                      <a
                        key={subject.id}
                        href={`/subject/${subject.id}`}
                        className="card-surface card-hover group flex items-start gap-4 p-6"
                      >
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                          <Icon name="book" size={24} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            {subject.code?.trim() || "Subject"}
                          </p>
                          <h3 className="truncate text-lg font-bold text-slate-900">
                            {subject.name}
                          </h3>
                          <p className="mt-1 text-sm text-slate-500">
                            View study material
                          </p>
                        </div>
                        <Icon
                          name="arrow"
                          size={18}
                          className="ml-auto shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5"
                        />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <EmptyState
              title="Choose a course and semester"
              description="Select BCA or BBA and a semester above to view the subjects for that semester."
            />
          )}
        </Container>
      </section>
    </>
  );
}