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
import { listSubjects } from "@/lib/data/admin";
import { getParam, type SearchParams } from "@/lib/params";
import {
  createSubject,
  deleteSubject,
  setSubjectActive,
  updateSubject,
} from "./actions";

const COURSES = ["BCA", "BBA"] as const;
const SEMESTERS = [1, 2, 3, 4, 5, 6] as const;

export default async function AdminSubjectsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const error = getParam(params, "error");
  const ok = getParam(params, "ok");
  const subjects = await listSubjects();

  return (
    <>
      <AdminHeader
        title="Subjects"
        description="Create, edit and hide BBA and BCA subjects. Hidden subjects disappear from the public site."
      />

      {error ? <Banner kind="error">{error}</Banner> : null}
      {ok ? (
        <Banner kind="success">
          {ok === "created"
            ? "Subject created."
            : ok === "deleted"
              ? "Subject removed."
              : "Subject updated."}
        </Banner>
      ) : null}

      <FormPanel
        title="Add subject"
        description="Subjects are unique per name, course and semester."
      >
        <form action={createSubject} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Field label="Subject name" htmlFor="name">
              <input
                id="name"
                name="name"
                required
                maxLength={255}
                placeholder="e.g. Financial Accounting"
                className={inputClass}
              />
            </Field>
          </div>
          <Field label="Code (optional)" htmlFor="code">
            <input
              id="code"
              name="code"
              maxLength={255}
              placeholder="e.g. BBA-101"
              className={inputClass}
            />
          </Field>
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
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-600 lg:col-span-2">
            <input
              type="checkbox"
              name="active"
              defaultChecked
              className="h-4 w-4 rounded border-cream-300 text-brand-500 focus:ring-brand-200"
            />
            Active (visible on the website)
          </label>
          <div className="flex items-end lg:col-span-4">
            <SubmitButton>Add subject</SubmitButton>
          </div>
        </form>
      </FormPanel>

      {subjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-cream-300 bg-white/60 px-6 py-12 text-center">
          <h3 className="text-lg font-bold text-slate-800">No subjects yet</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Add the first subject above. It will appear on the public subjects
            page immediately.
          </p>
        </div>
      ) : (
        <div className="card-surface overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-cream-100/60 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Subject</th>
                <th className="px-5 py-3">Course</th>
                <th className="px-5 py-3">Semester</th>
                <th className="px-5 py-3">Resources</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subject) => (
                <tr
                  key={subject.id}
                  className="border-t border-cream-200 align-top"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">{subject.name}</p>
                    <p className="text-xs text-slate-500">
                      {subject.code?.trim() || "No code"}
                    </p>
                    <RowForm title="Edit">
                      <form
                        action={updateSubject}
                        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
                      >
                        <input type="hidden" name="id" value={subject.id} />
                        <div className="sm:col-span-2">
                          <Field label="Subject name" htmlFor={`name-${subject.id}`}>
                            <input
                              id={`name-${subject.id}`}
                              name="name"
                              required
                              maxLength={255}
                              defaultValue={subject.name}
                              className={inputClass}
                            />
                          </Field>
                        </div>
                        <Field label="Code" htmlFor={`code-${subject.id}`}>
                          <input
                            id={`code-${subject.id}`}
                            name="code"
                            maxLength={255}
                            defaultValue={subject.code ?? ""}
                            className={inputClass}
                          />
                        </Field>
                        <Field label="Course" htmlFor={`course-${subject.id}`}>
                          <select
                            id={`course-${subject.id}`}
                            name="course"
                            defaultValue={subject.course}
                            className={inputClass}
                          >
                            {COURSES.map((course) => (
                              <option key={course} value={course}>
                                {course}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Semester" htmlFor={`semester-${subject.id}`}>
                          <select
                            id={`semester-${subject.id}`}
                            name="semester"
                            defaultValue={subject.semester}
                            className={inputClass}
                          >
                            {SEMESTERS.map((semester) => (
                              <option key={semester} value={semester}>
                                Semester {semester}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                          <input
                            type="checkbox"
                            name="active"
                            defaultChecked={subject.active}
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
                  <td className="px-5 py-4 text-slate-600">{subject.course}</td>
                  <td className="px-5 py-4 text-slate-600">
                    Semester {subject.semester}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {subject.resourceCount}
                  </td>
                  <td className="px-5 py-4">
                    <StatusPill active={subject.active} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-2">
                      <form action={setSubjectActive}>
                        <input type="hidden" name="id" value={subject.id} />
                        <input
                          type="hidden"
                          name="active"
                          value={subject.active ? "false" : "true"}
                        />
                        <SubmitButton variant="ghost">
                          {subject.active ? "Hide" : "Show"}
                        </SubmitButton>
                      </form>
                      <form action={deleteSubject}>
                        <input type="hidden" name="id" value={subject.id} />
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