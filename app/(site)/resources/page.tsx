import Link from "next/link";
import { Container } from "@/components/site/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { EmptyState } from "@/components/home/EmptyState";
import { ResourceCard } from "@/components/home/ResourceCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import {
  FilterBar,
  controlClass,
  labelClass,
} from "@/components/filters/FilterBar";
import { getParam, type SearchParams } from "@/lib/params";
import { getResources } from "@/lib/data/academic";
import { RESOURCE_TYPE_LABELS, type ResourceType } from "@/lib/types";

const COURSES = ["BBA", "BCA"] as const;
const SEMESTERS = [1, 2, 3, 4, 5, 6] as const;
const TYPES = Object.keys(RESOURCE_TYPE_LABELS) as ResourceType[];

const TYPE_TILES: { icon: IconName; label: string; type: ResourceType }[] = [
  { icon: "book", label: "Notes", type: "NOTES" },
  { icon: "file", label: "PYQs", type: "PYQ" },
  { icon: "note", label: "E-Books", type: "EBOOK" },
  { icon: "spark", label: "Important", type: "IMPORTANT_QUESTION" },
];

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const q = (getParam(params, "q") ?? "").trim().toLowerCase();
  const course = getParam(params, "course") ?? "";
  const semester = getParam(params, "semester") ?? "";
  const type = getParam(params, "type") ?? "";
  const subject = (getParam(params, "subject") ?? "").trim().toLowerCase();
  const sort = getParam(params, "sort") ?? "featured";

  let results = await getResources();

  if (q) {
    results = results.filter((resource) =>
      resource.title.toLowerCase().includes(q),
    );
  }
  if (course) {
    results = results.filter((resource) => resource.course === course);
  }
  if (semester) {
    results = results.filter(
      (resource) => String(resource.semester) === semester,
    );
  }
  if (type) {
    results = results.filter((resource) => resource.type === type);
  }
  if (subject) {
    results = results.filter((resource) =>
      (resource.subjectName ?? "").toLowerCase().includes(subject),
    );
  }

  results = [...results].sort((a, b) => {
    if (sort === "newest") {
      return (b.createdAt ?? "").localeCompare(a.createdAt ?? "");
    }
    if (sort === "downloads") {
      return b.downloadCount - a.downloadCount;
    }
    if (sort === "title") {
      return a.title.localeCompare(b.title);
    }
    return Number(b.featured) - Number(a.featured);
  });

  return (
    <>
      <PageHeader
        badge="Resources"
        title="Academic Resources"
        description="Browse syllabus, PYQs, notes, e-books and important questions for JUT BBA and BCA students."
      />

      <section className="bg-cream-100/40">
        <Container className="py-10">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {TYPE_TILES.map((tile) => (
              <Link
                key={tile.type}
                href={`/resources?type=${tile.type}`}
                className="card-surface card-hover flex items-center gap-3 p-5"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                  <Icon name={tile.icon} size={22} />
                </span>
                <span className="font-bold text-slate-900">{tile.label}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream-50/40">
        <Container className="py-10">
          <FilterBar action="/resources">
            <div className="col-span-2 sm:col-span-1">
              <label className={labelClass} htmlFor="q">
                Search
              </label>
              <input
                id="q"
                name="q"
                defaultValue={getParam(params, "q") ?? ""}
                placeholder="Search by title"
                className={controlClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="course">
                Course
              </label>
              <select
                id="course"
                name="course"
                defaultValue={course}
                className={controlClass}
              >
                <option value="">All Courses</option>
                {COURSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="semester">
                Semester
              </label>
              <select
                id="semester"
                name="semester"
                defaultValue={semester}
                className={controlClass}
              >
                <option value="">All Semesters</option>
                {SEMESTERS.map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="type">
                Resource Type
              </label>
              <select
                id="type"
                name="type"
                defaultValue={type}
                className={controlClass}
              >
                <option value="">All Types</option>
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {RESOURCE_TYPE_LABELS[t]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="subject">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                defaultValue={getParam(params, "subject") ?? ""}
                placeholder="Subject name"
                className={controlClass}
              />
            </div>
          </FilterBar>

          <div className="mt-8 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              <strong className="text-slate-900">{results.length}</strong>{" "}
              resource(s) found
            </p>
          </div>

          <div className="mt-6">
            {results.length === 0 ? (
              <EmptyState
                title="No resources found"
                description="Try changing or clearing the filters. Resources will appear here once the administrator adds them."
              />
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((resource) => (
                  <ResourceCard
                    key={resource.id}
                    title={resource.title}
                    type={RESOURCE_TYPE_LABELS[resource.type]}
                    course={resource.course}
                    semester={resource.semester}
                    subjectName={resource.subjectName}
                    description={resource.description}
                    downloads={resource.downloadCount}
                    featured={resource.featured}
                    detailHref={`/resource/${resource.id}`}
                    downloadHref={
                      resource.fileUrl
                        ? `/resource/${resource.id}/download`
                        : null
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}