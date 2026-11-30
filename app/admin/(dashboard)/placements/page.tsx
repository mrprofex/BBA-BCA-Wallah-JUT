import {
  AdminHeader,
  EmptyPanel,
  PendingDbNote,
} from "@/components/admin/AdminUI";

export default function AdminPlacementsPage() {
  return (
    <>
      <AdminHeader
        title="Placements"
        description="Manage placement opportunities for BBA and BCA students."
      />
      <div className="mb-6">
        <PendingDbNote />
      </div>
      <EmptyPanel
        title="No placements yet"
        description="Placement opportunities will appear here once the database is provisioned."
      />
    </>
  );
}