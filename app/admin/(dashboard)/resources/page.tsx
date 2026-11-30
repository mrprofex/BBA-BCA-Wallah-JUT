import {
  AdminHeader,
  EmptyPanel,
  PendingDbNote,
} from "@/components/admin/AdminUI";

export default function AdminResourcesPage() {
  return (
    <>
      <AdminHeader
        title="Study Resources"
        description="Manage syllabus, notes, PYQs, e-books and important questions."
      />
      <div className="mb-6">
        <PendingDbNote />
      </div>
      <EmptyPanel
        title="No resources yet"
        description="Study resources will appear here once the database is provisioned and the administrator adds them."
      />
    </>
  );
}