import {
  AdminHeader,
  Banner,
  Field,
  FormPanel,
  SubmitButton,
  inputClass,
} from "@/components/admin/AdminUI";
import { listResources, subjectOptions } from "@/lib/data/admin";
import { getParam, type SearchParams } from "@/lib/params";
import { RESOURCE_TYPE_LABELS, type ResourceType } from "@/lib/types";
import { deleteUpload, uploadResource } from "./actions";

const COURSES = ["BCA", "BBA"] as const;
const SEMESTERS = [1, 2, 3, 4, 5, 6] as const;
const TYPES = Object.keys(RESOURCE_TYPE_LABELS) as ResourceType[];

export default async function AdminUploadsPage({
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
  const uploads = resources.filter((resource) =>
    resource.fileUrl?.startsWith("/uploads/"),
  );

  return (
    <>
      <AdminHeader
        title="PDF Uploads"
        description="Upload a PDF and publish it as a resource in one step. Files are stored on the server under /uploads."
      />

      {error ? <Banner kind="error">{error}</Banner> : null}
      {ok ? (
        <Banner kind="success">
          {ok === "uploaded"
            ? "PDF uploaded and resource created."
            : "Upload deleted."}
        </Banner>
      ) : null}

      <FormPanel
        title="Upload PDF"
        description="Maximum 25 MB. Only .pdf files are accepted."
      >
        <form
          action={uploadResource}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="sm:col-span-2">
            <Field label="Title" htmlFor="title">
              <input
                id="title"
                name="title"
                required
                maxLength={255}
                placeholder="e.g. BCA Semester 3 — DBMS Notes"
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
                  {subject.course} S{subject.semester} · {subject.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Type" htmlFor="type">
            <select id="type" name="type" className={inputClass} defaultValue="NOTES">
              {TYPES.map((type) => (
                <option key={type} value={type}>
                  {RESOURCE_TYPE_LABELS[type]}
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
          <div className="sm:col-span-2">
            <Field label="PDF file" htmlFor="file">
              <input
                id="file"
                name="file"
                type="file"
                accept="application/pdf,.pdf"
                required
                className="w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-100 file:px-3 file:py-1.5 file:text-sm file:font-bold file:text-brand-800"
              />
            </Field>
          </div>
          <div className="sm:col-span-2 lg:col-span-4">
            <Field label="Description (optional)" htmlFor="description">
              <textarea
                id="description"
                name="description"
                rows={2}
                maxLength={1500}
                className={inputClass}
              />
            </Field>
          </div>
          <div className="flex items-end lg:col-span-4">
            <SubmitButton>Upload and publish</SubmitButton>
          </div>
        </form>
      </FormPanel>

      {uploads.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-cream-300 bg-white/60 px-6 py-12 text-center">
          <h3 className="text-lg font-bold text-slate-800">No files uploaded</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Uploaded PDFs will be listed here with a download link.
          </p>
        </div>
      ) : (
        <div className="card-surface overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-cream-100/60 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">File</th>
                <th className="px-5 py-3">Course</th>
                <th className="px-5 py-3">Downloads</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {uploads.map((resource) => (
                <tr key={resource.id} className="border-t border-cream-200">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">{resource.title}</p>
                    <p className="break-all text-xs text-slate-500">
                      {resource.fileUrl}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {resource.course} · Semester {resource.semester}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {resource.downloadCount}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={resource.fileUrl ?? "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm font-bold text-slate-700 hover:border-brand-300 hover:text-brand-800"
                      >
                        Open
                      </a>
                      <form action={deleteUpload}>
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