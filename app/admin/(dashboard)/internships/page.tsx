import {
  AdminHeader,
  EmptyPanel,
  PendingDbNote,
} from "@/components/admin/AdminUI";

export default function AdminInternshipsPage() {
  return (
    <>
      <AdminHeader
        title="Internships"
        description="Manage internship opportunities for BBA and BCA students."
      />
      <div className="mb-6">
        <PendingDbNote />
      </div>
      <EmptyPanel
        title="No internships yet"
        description="Internship opportunities will appear here once the database is provisioned."
      />
    </>
  );
}