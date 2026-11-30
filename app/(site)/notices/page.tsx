import { Container } from "@/components/site/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { EmptyState } from "@/components/home/EmptyState";
import { NoticeCard } from "@/components/home/NoticeCard";
import { Icon } from "@/components/ui/Icon";
import {
  FilterBar,
  controlClass,
  labelClass,
} from "@/components/filters/FilterBar";
import { getParam, type SearchParams } from "@/lib/params";
import { getNotices } from "@/lib/data/academic";

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const q = (getParam(params, "q") ?? "").trim().toLowerCase();
  const category = (getParam(params, "category") ?? "").trim().toLowerCase();

  let notices = await getNotices();
  if (q) {
    notices = notices.filter(
      (notice) =>
        notice.title.toLowerCase().includes(q) ||
        (notice.content ?? "").toLowerCase().includes(q),
    );
  }
  if (category) {
    notices = notices.filter((notice) =>
      (notice.category ?? "").toLowerCase().includes(category),
    );
  }

  const pinned = notices.filter((notice) => notice.pinned);
  const rest = notices.filter((notice) => !notice.pinned);

  return (
    <>
      <PageHeader
        badge="Notices"
        title="Notices & Updates"
        description="University updates, exam notices and important announcements for JUT BBA and BCA students."
      />

      <section className="bg-cream-100/40">
        <Container className="py-10">
          <FilterBar action="/notices" className="sm:grid-cols-2 lg:grid-cols-3">
            <div className="col-span-2 sm:col-span-1">
              <label className={labelClass} htmlFor="q">
                Search
              </label>
              <input
                id="q"
                name="q"
                defaultValue={getParam(params, "q") ?? ""}
                placeholder="Search notices"
                className={controlClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="category">
                Category
              </label>
              <input
                id="category"
                name="category"
                defaultValue={getParam(params, "category") ?? ""}
                placeholder="Exam / Placement / University"
                className={controlClass}
              />
            </div>
          </FilterBar>
        </Container>
      </section>

      <section className="bg-cream-50/40">
        <Container className="py-12">
          {pinned.length > 0 ? (
            <div className="mb-12">
              <div className="mb-5 flex items-center gap-2 text-brand-800">
                <Icon name="pin" size={18} />
                <h2 className="text-sm font-bold uppercase tracking-[0.18em]">
                  Pinned Notices
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {pinned.map((notice) => (
                  <NoticeCard
                    key={notice.id}
                    title={notice.title}
                    content={notice.content}
                    category={notice.category}
                    noticeDate={notice.noticeDate}
                    pinned
                    externalUrl={notice.externalUrl}
                  />
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex items-end justify-between">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
              All Notices
            </h2>
            <span className="rounded-full border border-cream-200 bg-white/70 px-3 py-1 text-sm font-medium text-slate-500">
              {notices.length} notice(s)
            </span>
          </div>

          <div className="mt-6">
            {notices.length === 0 ? (
              <EmptyState
                title="No notices found"
                description="Try changing or clearing the filters. Notices will appear here once the administrator adds them."
              />
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {rest.map((notice) => (
                  <NoticeCard
                    key={notice.id}
                    title={notice.title}
                    content={notice.content}
                    category={notice.category}
                    noticeDate={notice.noticeDate}
                    externalUrl={notice.externalUrl}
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