import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { EmptyState } from "@/components/home/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { getSubject, getResources } from "@/lib/data/academic";
import { RESOURCE_TYPE_LABELS, type ResourceType } from "@/lib/types";
import type { AcademicResource } from "@/lib/types";
import { ResourceCard } from "@/components/home/ResourceCard";

export default async function SubjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const subject = await getSubject(id);
  if (!subject) notFound();

  const grouped = new Map<ResourceType, AcademicResource[]>();
  const resources = await getResources();
  for (const type of Object.keys(RESOURCE_TYPE_LABELS) as ResourceType[]) {
    const items = resources.filter(
      (resource) => resource.subjectId === subject.id && resource.type === type,
    );
    if (items.length > 0) grouped.set(type, items);
  }

  return (
    <>
      <PageHeader
        badge={`${subject.course} • Semester ${subject.semester}`}
        title={subject.name}
        description={
          subject.code?.trim()
            ? `Subject Code: ${subject.code}`
            : "Study material for this subject."
        }
      />

      <section className="bg-cream-50/40">
        <Container className="py-12">
          {grouped.size === 0 ? (
            <EmptyState
              title="No resources available yet"
              description="Resources for this subject will appear here when added by the administrator."
            />
          ) : (
            <div className="space-y-12">
              {[...grouped.entries()].map(([type, items]) => (
                <div key={type}>
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand-700">
                      <Icon name="file" size={20} />
                    </span>
                    <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                      {RESOURCE_TYPE_LABELS[type]}
                    </h2>
                    <span className="text-sm text-slate-400">
                      {items.length} item(s)
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((resource) => (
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
                </div>
              ))}
            </div>
          )}

          <div className="mt-10">
            <Link
              href={`/subjects?course=${subject.course}&semester=${subject.semester}`}
              className="text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              ← Back to subjects
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}