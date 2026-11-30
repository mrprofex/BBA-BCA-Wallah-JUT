import {
  Banner,
  Field,
  FormPanel,
  RowForm,
  StatusPill,
  SubmitButton,
  inputClass,
} from "@/components/admin/AdminUI";
import type { AdminOpportunity } from "@/lib/data/admin";
import {
  createOpportunity,
  deleteOpportunity,
  setOpportunityActive,
  updateOpportunity,
} from "@/lib/admin/opportunity-actions";

export function OpportunitySection({
  type,
  items,
  error,
  ok,
}: {
  type: "PLACEMENT" | "INTERNSHIP";
  items: AdminOpportunity[];
  error?: string;
  ok?: string;
}) {
  const noun = type === "PLACEMENT" ? "placement" : "internship";

  return (
    <>
      {error ? <Banner kind="error">{error}</Banner> : null}
      {ok ? (
        <Banner kind="success">
          {ok === "created"
            ? `${noun} added.`
            : ok === "deleted"
              ? `${noun} deleted.`
              : `${noun} updated.`}
        </Banner>
      ) : null}

      <FormPanel title={`Add ${noun}`} description="Only active records are public.">
        <form
          action={createOpportunity}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <input type="hidden" name="type" value={type} />
          <Field label="Company" htmlFor="company">
            <input
              id="company"
              name="company"
              required
              maxLength={255}
              placeholder="e.g. Infosys"
              className={inputClass}
            />
          </Field>
          <Field label="Role" htmlFor="role">
            <input
              id="role"
              name="role"
              required
              maxLength={255}
              placeholder="e.g. Graduate Trainee"
              className={inputClass}
            />
          </Field>
          <Field label="Location (optional)" htmlFor="location">
            <input
              id="location"
              name="location"
              maxLength={255}
              placeholder="e.g. Pune / Remote"
              className={inputClass}
            />
          </Field>
          <Field label="Batch (optional)" htmlFor="batch">
            <input
              id="batch"
              name="batch"
              maxLength={255}
              placeholder="e.g. 2026"
              className={inputClass}
            />
          </Field>
          <Field label="Eligible courses (optional)" htmlFor="eligibleCourses">
            <input
              id="eligibleCourses"
              name="eligibleCourses"
              maxLength={255}
              placeholder="e.g. BBA, BCA"
              className={inputClass}
            />
          </Field>
          <Field label="Eligibility (optional)" htmlFor="eligibility">
            <input
              id="eligibility"
              name="eligibility"
              maxLength={255}
              placeholder="e.g. 60% aggregate"
              className={inputClass}
            />
          </Field>
          <Field label="Apply URL (optional)" htmlFor="applyUrl">
            <input
              id="applyUrl"
              name="applyUrl"
              maxLength={255}
              placeholder="https://..."
              className={inputClass}
            />
          </Field>
          <Field label="Deadline (optional)" htmlFor="deadline">
            <input
              id="deadline"
              name="deadline"
              type="date"
              className={inputClass}
            />
          </Field>
          <div className="sm:col-span-2 lg:col-span-4">
            <Field label="Description (optional)" htmlFor="description">
              <textarea
                id="description"
                name="description"
                rows={3}
                maxLength={2500}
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
            <SubmitButton>Add {noun}</SubmitButton>
          </div>
        </form>
      </FormPanel>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-cream-300 bg-white/60 px-6 py-12 text-center">
          <h3 className="text-lg font-bold text-slate-800">
            No {noun}s yet
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Add the first {noun} above. It will appear on the public{" "}
            {type === "PLACEMENT" ? "placements" : "internships"} page.
          </p>
        </div>
      ) : (
        <div className="card-surface overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-cream-100/60 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Company / Role</th>
                <th className="px-5 py-3">Location</th>
                <th className="px-5 py-3">Deadline</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-t border-cream-200 align-top">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">{item.role}</p>
                    <p className="text-xs text-slate-500">{item.company}</p>
                    <RowForm title="Edit">
                      <form
                        action={updateOpportunity}
                        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
                      >
                        <input type="hidden" name="id" value={item.id} />
                        <input type="hidden" name="type" value={type} />
                        <Field label="Company" htmlFor={`company-${item.id}`}>
                          <input
                            id={`company-${item.id}`}
                            name="company"
                            required
                            maxLength={255}
                            defaultValue={item.company}
                            className={inputClass}
                          />
                        </Field>
                        <Field label="Role" htmlFor={`role-${item.id}`}>
                          <input
                            id={`role-${item.id}`}
                            name="role"
                            required
                            maxLength={255}
                            defaultValue={item.role}
                            className={inputClass}
                          />
                        </Field>
                        <Field label="Location" htmlFor={`location-${item.id}`}>
                          <input
                            id={`location-${item.id}`}
                            name="location"
                            maxLength={255}
                            defaultValue={item.location ?? ""}
                            className={inputClass}
                          />
                        </Field>
                        <Field label="Batch" htmlFor={`batch-${item.id}`}>
                          <input
                            id={`batch-${item.id}`}
                            name="batch"
                            maxLength={255}
                            defaultValue={item.batch ?? ""}
                            className={inputClass}
                          />
                        </Field>
                        <Field
                          label="Eligible courses"
                          htmlFor={`courses-${item.id}`}
                        >
                          <input
                            id={`courses-${item.id}`}
                            name="eligibleCourses"
                            maxLength={255}
                            defaultValue={item.eligibleCourses ?? ""}
                            className={inputClass}
                          />
                        </Field>
                        <Field label="Eligibility" htmlFor={`elig-${item.id}`}>
                          <input
                            id={`elig-${item.id}`}
                            name="eligibility"
                            maxLength={255}
                            defaultValue={item.eligibility ?? ""}
                            className={inputClass}
                          />
                        </Field>
                        <Field label="Apply URL" htmlFor={`apply-${item.id}`}>
                          <input
                            id={`apply-${item.id}`}
                            name="applyUrl"
                            maxLength={255}
                            defaultValue={item.applyUrl ?? ""}
                            className={inputClass}
                          />
                        </Field>
                        <Field label="Deadline" htmlFor={`deadline-${item.id}`}>
                          <input
                            id={`deadline-${item.id}`}
                            name="deadline"
                            type="date"
                            defaultValue={item.deadline ?? ""}
                            className={inputClass}
                          />
                        </Field>
                        <div className="sm:col-span-2 lg:col-span-4">
                          <Field label="Description" htmlFor={`desc-${item.id}`}>
                            <textarea
                              id={`desc-${item.id}`}
                              name="description"
                              rows={2}
                              maxLength={2500}
                              defaultValue={item.description ?? ""}
                              className={inputClass}
                            />
                          </Field>
                        </div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                          <input
                            type="checkbox"
                            name="featured"
                            defaultChecked={item.featured}
                            className="h-4 w-4 rounded border-cream-300 text-brand-500 focus:ring-brand-200"
                          />
                          Featured
                        </label>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                          <input
                            type="checkbox"
                            name="active"
                            defaultChecked={item.active}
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
                    {item.location ?? "â€”"}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {item.deadline ?? "â€”"}
                  </td>
                  <td className="px-5 py-4">
                    <StatusPill active={item.active} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-2">
                      <form action={setOpportunityActive}>
                        <input type="hidden" name="id" value={item.id} />
                        <input
                          type="hidden"
                          name="active"
                          value={item.active ? "false" : "true"}
                        />
                        <SubmitButton variant="ghost">
                          {item.active ? "Hide" : "Show"}
                        </SubmitButton>
                      </form>
                      <form action={deleteOpportunity}>
                        <input type="hidden" name="id" value={item.id} />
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
