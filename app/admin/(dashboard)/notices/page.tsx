import {
  AdminHeader,
  Banner,
  Field,
  FormPanel,
  RowForm,
  StatusPill,
  SubmitButton,
  inputClass,
} from "@/components/admin/AdminUI";
import { listNotices } from "@/lib/data/admin";
import { getParam, type SearchParams } from "@/lib/params";
import {
  createNotice,
  deleteNotice,
  setNoticeActive,
  updateNotice,
} from "./actions";

export default async function AdminNoticesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const error = getParam(params, "error");
  const ok = getParam(params, "ok");
  const notices = await listNotices();

  return (
    <>
      <AdminHeader
        title="Notices"
        description="Publish university notices and announcements. Pinned notices appear at the top of the public site."
      />

      {error ? <Banner kind="error">{error}</Banner> : null}
      {ok ? (
        <Banner kind="success">
          {ok === "created"
            ? "Notice published."
            : ok === "deleted"
              ? "Notice deleted."
              : "Notice updated."}
        </Banner>
      ) : null}

      <FormPanel title="Add notice" description="Only active notices are public.">
        <form action={createNotice} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Field label="Title" htmlFor="title">
              <input
                id="title"
                name="title"
                required
                maxLength={255}
                placeholder="e.g. Semester 6 examination schedule"
                className={inputClass}
              />
            </Field>
          </div>
          <Field label="Category (optional)" htmlFor="category">
            <input
              id="category"
              name="category"
              maxLength={255}
              placeholder="Exam / University"
              className={inputClass}
            />
          </Field>
          <Field label="Notice date (optional)" htmlFor="noticeDate">
            <input
              id="noticeDate"
              name="noticeDate"
              type="date"
              className={inputClass}
            />
          </Field>
          <div className="sm:col-span-2 lg:col-span-4">
            <Field label="Content (optional)" htmlFor="content">
              <textarea
                id="content"
                name="content"
                rows={3}
                maxLength={3000}
                className={inputClass}
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="External URL (optional)" htmlFor="externalUrl">
              <input
                id="externalUrl"
                name="externalUrl"
                maxLength={255}
                placeholder="https://..."
                className={inputClass}
              />
            </Field>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
            <input
              type="checkbox"
              name="pinned"
              className="h-4 w-4 rounded border-cream-300 text-brand-500 focus:ring-brand-200"
            />
            Pinned
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
            <input
              type="checkbox"
              name="active"
              defaultChecked
              className="h-4 w-4 rounded border-cream-300 text-brand-500 focus:ring-brand-200"
            />
            Active
          </label>
          <div className="flex items-end lg:col-span-4">
            <SubmitButton>Publish notice</SubmitButton>
          </div>
        </form>
      </FormPanel>

      {notices.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-cream-300 bg-white/60 px-6 py-12 text-center">
          <h3 className="text-lg font-bold text-slate-800">No notices yet</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Published notices appear here and on the public notices page.
          </p>
        </div>
      ) : (
        <div className="card-surface overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-cream-100/60 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Notice</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Pinned</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {notices.map((notice) => (
                <tr key={notice.id} className="border-t border-cream-200 align-top">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">{notice.title}</p>
                    <p className="text-xs text-slate-500">
                      {notice.category?.trim() || "No category"}
                    </p>
                    <RowForm title="Edit">
                      <form
                        action={updateNotice}
                        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
                      >
                        <input type="hidden" name="id" value={notice.id} />
                        <div className="sm:col-span-2">
                          <Field label="Title" htmlFor={`title-${notice.id}`}>
                            <input
                              id={`title-${notice.id}`}
                              name="title"
                              required
                              maxLength={255}
                              defaultValue={notice.title}
                              className={inputClass}
                            />
                          </Field>
                        </div>
                        <Field label="Category" htmlFor={`category-${notice.id}`}>
                          <input
                            id={`category-${notice.id}`}
                            name="category"
                            maxLength={255}
                            defaultValue={notice.category ?? ""}
                            className={inputClass}
                          />
                        </Field>
                        <Field label="Notice date" htmlFor={`date-${notice.id}`}>
                          <input
                            id={`date-${notice.id}`}
                            name="noticeDate"
                            type="date"
                            defaultValue={notice.noticeDate ?? ""}
                            className={inputClass}
                          />
                        </Field>
                        <div className="sm:col-span-2 lg:col-span-4">
                          <Field label="Content" htmlFor={`content-${notice.id}`}>
                            <textarea
                              id={`content-${notice.id}`}
                              name="content"
                              rows={3}
                              maxLength={3000}
                              defaultValue={notice.content ?? ""}
                              className={inputClass}
                            />
                          </Field>
                        </div>
                        <div className="sm:col-span-2">
                          <Field label="External URL" htmlFor={`url-${notice.id}`}>
                            <input
                              id={`url-${notice.id}`}
                              name="externalUrl"
                              maxLength={255}
                              defaultValue={notice.externalUrl ?? ""}
                              className={inputClass}
                            />
                          </Field>
                        </div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                          <input
                            type="checkbox"
                            name="pinned"
                            defaultChecked={notice.pinned}
                            className="h-4 w-4 rounded border-cream-300 text-brand-500 focus:ring-brand-200"
                          />
                          Pinned
                        </label>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                          <input
                            type="checkbox"
                            name="active"
                            defaultChecked={notice.active}
                            className="h-4 w-4 rounded border-cream-300 text-brand-500 focus:ring-brand-200"
                          />
                          Active
                        </label>
                        <div className="flex items-end">
                          <SubmitButton variant="ghost">Save changes</SubmitButton>
                        </div>
                      </form>
                    </RowForm>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {notice.noticeDate ?? "—"}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {notice.pinned ? "Yes" : "No"}
                  </td>
                  <td className="px-5 py-4">
                    <StatusPill active={notice.active} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-2">
                      <form action={setNoticeActive}>
                        <input type="hidden" name="id" value={notice.id} />
                        <input
                          type="hidden"
                          name="active"
                          value={notice.active ? "false" : "true"}
                        />
                        <SubmitButton variant="ghost">
                          {notice.active ? "Hide" : "Show"}
                        </SubmitButton>
                      </form>
                      <form action={deleteNotice}>
                        <input type="hidden" name="id" value={notice.id} />
                        <SubmitButton variant="danger">Delete</SubmitButton>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}