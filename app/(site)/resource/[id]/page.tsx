import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/Container";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { getResource } from "@/lib/data/academic";
import { RESOURCE_TYPE_LABELS } from "@/lib/types";

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resource = await getResource(id);
  if (!resource) notFound();

  return (
    <>
      <section className="border-b border-cream-200/70 bg-cream-100/40">
        <Container className="py-12">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-700"
          >
            ← Back to resources
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {resource.featured ? (
              <Badge variant="featured">Featured</Badge>
            ) : null}
            <Badge variant="brand">
              {RESOURCE_TYPE_LABELS[resource.type]}
            </Badge>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {resource.title}
          </h1>
          <p className="mt-2 font-medium text-slate-500">
            {resource.course} • Semester {resource.semester}
            {resource.subjectName ? ` • ${resource.subjectName}` : ""}
          </p>
        </Container>
      </section>

      <section className="bg-cream-50/40">
        <Container className="py-12">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="card-surface p-8">
              {resource.sessionYear ? (
                <p className="text-sm font-semibold text-slate-500">
                  Session / Year: {resource.sessionYear}
                </p>
              ) : null}
              {resource.description ? (
                <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-700">
                  {resource.description}
                </p>
              ) : (
                <p className="text-slate-500">
                  No description provided for this resource.
                </p>
              )}
              <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-500">
                <Icon name="download" size={18} className="text-brand-600" />
                {resource.downloadCount} downloads
              </p>
            </div>

            <div className="card-surface h-fit p-6">
              <p className="text-sm font-bold text-slate-900">Download</p>
              {resource.fileUrl ? (
                <Link
                  href={`/resource/${resource.id}/download`}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-400 px-5 py-3 font-bold text-slate-900 transition-colors hover:bg-brand-300"
                >
                  <Icon name="download" size={18} />
                  Download / Open
                </Link>
              ) : (
                <p className="mt-3 text-sm text-slate-500">
                  No file attached yet. Check back soon.
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}