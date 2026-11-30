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
import { listResources, subjectOptions } from "@/lib/data/admin";
import { getParam, type SearchParams } from "@/lib/params";
import { RESOURCE_TYPE_LABELS, type ResourceType } from "@/lib/types";
import {
  createResource,
  deleteResource,
  setResourceActive,
  updateResource,
} from "./actions";

const COURSES = ["BCA", "BBA"] as const;
const SEMESTERS = [1, 2, 3, 4, 5, 6] as const;
const TYPES = Object.keys(RESOURCE_TYPE_LABELS) as ResourceType[];

function typeLabel(type: ResourceType): string {
  return RESOURCE_TYPE_LABELS[type];
}

export default async function AdminResourcesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const error = getParam(params, "error");
  const ok = getParam(params, "ok");
  const [resources, subjects] = await Promise.all([
    listResources(),
    subjectOptions(),
  ]);

  return (
    <>
      <AdminHeader
        title="Study Resources"
        description="Syllabus, notes, PYQs, e-books and important questions stored in the database."
      />

      {error ? <Banner kind="error">{error}</Banner> : null}
      {ok ? (
        <Banner kind="success">
          {ok === "created"
            ? "Resource created."
            : ok === "deleted"
              ? "Resource deleted."
              : "Resource updated."}
        </Banner>
      ) : null}

      <FormPanel
        title="Add resource"
        description="Attach a file URL or upload a PDF from the Uploads section."
      >
        <form
          action={createResource}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="sm:col-span-2">
            <Field label="Title" htmlFor="title">
              <input
                id="title"
                name="title"
                required
                maxLength={255}
                placeholder="e.g. Financial Accounting — Unit 1 Notes"
                className={inputClass}
              />
            </Field>
          </div>
          <Field label="Course" htmlFor="course">
            <select id="course" name="course" className={inputClass} defaultValue="BCA">
              {COURSES.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Semester" htmlFor="semester">
            <select
              id="semester"
              name="semester"
              className={inputClass}
              defaultValue="1"
            >
              {SEMESTERS.map((semester) => (
                <option key={semester} value={semester}>
                  Semester {semester}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Subject (optional)" htmlFor="subjectId">
            <select id="subjectId" name="subjectId" className={inputClass}>
              <option value="">No subject</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.course} S{semesterLabel(subject.semester)} ·{" "}
                  {subject.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Type" htmlFor="type">
            <select id="type" name="type" className={inputClass} defaultValue="NOTES">
              {TYPES.map((type) => (
                <option key={type} value={type}>
                  {typeLabel(type)}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Session / year (optional)" htmlFor="sessionYear">
            <input
              id="sessionYear"
              name="sessionYear"
              maxLength={255}
              placeholder="e.g. 2025-26"
              className={inputClass}
            />
          </Field>
          <Field
            label="File URL (optional)"
            htmlFor="fileUrl"
            hint="Use /uploads/... for uploaded PDFs or a full https URL."
          >
            <input
              id="fileUrl"
              name="fileUrl"
              maxLength={255}
              placeholder="/uploads/file.pdf"
              className={inputClass}
            />
          </Field>
          <div className="sm:col-span-2 lg:col-span-4">
            <Field label="Description (optional)" htmlFor="description">
              <textarea
                id="description"
                name="description"
                rows={3}
                maxLength={1500}
                placeholder="Short description shown on the resource page."
                className={inputClass}
              />
            </Field>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
            <input
              type="checkbox"
              name="featured"
              className="h-4 w-4 rounded border-cream-300 text-brand-500 focus:ring-brand-200"
            />
            Featured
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
            <SubmitButton>Add resource</SubmitButton>
          </div>
        </form>
      </FormPanel>

      {resources.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-cream-300 bg-white/60 px-6 py-12 text-center">
          <h3 className="text-lg font-bold text-slate-800">No resources yet</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Add a resource above or upload a PDF in the Uploads section.
          </p>
        </div>
      ) : (
        <div className="card-surface overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-cream-100/60 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Resource</th>
                <th className="px-5 py-3">Course</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Downloads</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {resources.map((resource) => (
                <tr
                  key={resource.id}
                  className="border-t border-cream-200 align-top"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">{resource.title}</p>
                    <p className="text-xs text-slate-500">
                      {resource.subjectName ?? "No subject"} ·{" "}
                      {resource.sessionYear ?? "No session"}
                    </p>
                    {resource.fileUrl ? (
                      <p className="mt-1 break-all text-xs text-brand-700">
                        {resource.fileUrl}
                      </p>
                    ) : (
                      <p className="mt-1 text-xs text-slate-400">No file attached</p>
                    )}
                    <RowForm title="Edit">
                      <form
                        action={updateResource}
                        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
                      >
                        <input type="hidden" name="id" value={resource.id} />
                        <div className="sm:col-span-2">
                          <Field label="Title" htmlFor={`title-${resource.id}`}>
                            <input
                              id={`title-${resource.id}`}
                              name="title"
                              required
                              maxLength={255}
                              defaultValue={resource.title}
                              className={inputClass}
                            />
                          </Field>
                        </div>
                        <Field label="Course" htmlFor={`course-${resource.id}`}>
                          <select
                            id={`course-${resource.id}`}
                            name="course"
                            defaultValue={resource.course}
                            className={inputClass}
                          >
                            {COURSES.map((course) => (
                              <option key={course} value={course}>
                                {course}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Semester" htmlFor={`semester-${resource.id}`}>
                          <select
                            id={`semester-${resource.id}`}
                            name="semester"
                            defaultValue={resource.semester}
                            className={inputClass}
                          >
                            {SEMESTERS.map((semester) => (
                              <option key={semester} value={semester}>
                                Semester {semester}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Subject" htmlFor={`subject-${resource.id}`}>
                          <select
                            id={`subject-${resource.id}`}
                            name="subjectId"
                            defaultValue={resource.subjectId ?? ""}
                            className={inputClass}
                          >
                            <option value="">No subject</option>
                            {subjects.map((subject) => (
                              <option key={subject.id} value={subject.id}>
                                {subject.course} S{semesterLabel(subject.semester)} ·{" "}
                                {subject.name}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Type" htmlFor={`type-${resource.id}`}>
                          <select
                            id={`type-${resource.id}`}
                            name="type"
                            defaultValue={resource.type}
                            className={inputClass}
                          >
                            {TYPES.map((type) => (
                              <option key={type} value={type}>
                                {typeLabel(type)}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Session / year" htmlFor={`session-${resource.id}`}>
                          <input
                            id={`session-${resource.id}`}
                            name="sessionYear"
                            maxLength={255}
                            defaultValue={resource.sessionYear ?? ""}
                            className={inputClass}
                          />
                        </Field>
                        <Field label="File URL" htmlFor={`file-${resource.id}`}>
                          <input
                            id={`file-${resource.id}`}
                            name="fileUrl"
                            maxLength={255}
                            defaultValue={resource.fileUrl ?? ""}
                            className={inputClass}
                          />
                        </Field>
                        <div className="sm:col-span-2 lg:col-span-4">
                          <Field label="Description" htmlFor={`desc-${resource.id}`}>
                            <textarea
                              id={`desc-${resource.id}`}
                              name="description"
                              rows={2}
                              maxLength={1500}
                              defaultValue={resource.description ?? ""}
                              className={inputClass}
                            />
                          </Field>
                        </div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                          <input
                            type="checkbox"
                            name="featured"
                            defaultChecked={resource.featured}
                            className="h-4 w-4 rounded border-cream-300 text-brand-500 focus:ring-brand-200"
                          />
                          Featured
                        </label>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                          <input
                            type="checkbox"
                            name="active"
                            defaultChecked={resource.active}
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
                    {resource.course} · S{semesterLabel(resource.semester)}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {typeLabel(resource.type)}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {resource.downloadCount}
                  </td>
                  <td className="px-5 py-4">
                    <StatusPill active={resource.active} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-2">
                      <form action={setResourceActive}>
                        <input type="hidden" name="id" value={resource.id} />
                        <input
                          type="hidden"
                          name="active"
                          value={resource.active ? "false" : "true"}
                        />
                        <SubmitButton variant="ghost">
                          {resource.active ? "Hide" : "Show"}
                        </SubmitButton>
                      </form>
                      <form action={deleteResource}>
                        <input type="hidden" name="id" value={resource.id} />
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

function semesterLabel(semester: number): string {
  return String(semester);
}