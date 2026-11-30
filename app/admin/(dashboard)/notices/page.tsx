import {
  AdminHeader,
  EmptyPanel,
  PendingDbNote,
} from "@/components/admin/AdminUI";

export default function AdminNoticesPage() {
  return (
    <>
      <AdminHeader
        title="Notices"
        description="Manage university notices and announcements."
      />
      <div className="mb-6">
        <PendingDbNote />
      </div>
      <EmptyPanel
        title="No notices yet"
        description="Notices will appear here once the database is provisioned and the administrator adds them."
      />
    </>
  );
}