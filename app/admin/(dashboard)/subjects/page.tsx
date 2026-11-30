import {
  AdminHeader,
  EmptyPanel,
  PendingDbNote,
} from "@/components/admin/AdminUI";
import { subjects } from "@/lib/data/academic";

export default function AdminSubjectsPage() {
  return (
    <>
      <AdminHeader
        title="Subjects"
        description="Manage BBA and BCA subjects by course and semester."
      />
      <div className="mb-6">
        <PendingDbNote />
      </div>
      {subjects.length === 0 ? (
        <EmptyPanel
          title="No subjects yet"
          description="Subjects will appear here once the database is provisioned and the administrator adds them."
        />
      ) : (
        <div className="card-surface overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-cream-100/60 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Code</th>
                <th className="px-5 py-3">Course</th>
                <th className="px-5 py-3">Semester</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subject) => (
                <tr key={subject.id} className="border-t border-cream-200">
                  <td className="px-5 py-3 font-semibold text-slate-900">
                    {subject.name}
                  </td>
                  <td className="px-5 py-3 text-slate-500">
                    {subject.code?.trim() || "-"}
                  </td>
                  <td className="px-5 py-3 text-slate-500">{subject.course}</td>
                  <td className="px-5 py-3 text-slate-500">
                    {subject.semester}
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