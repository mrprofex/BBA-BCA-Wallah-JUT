import { AdminHeader } from "@/components/admin/AdminUI";
import { OpportunitySection } from "@/components/admin/OpportunitySection";
import { listOpportunities } from "@/lib/data/admin";
import { getParam, type SearchParams } from "@/lib/params";

export default async function AdminPlacementsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const items = await listOpportunities("PLACEMENT");

  return (
    <>
      <AdminHeader
        title="Placements"
        description="Full-time roles and graduate hiring drives for BBA and BCA students."
      />
      <OpportunitySection
        type="PLACEMENT"
        items={items}
        error={getParam(params, "error")}
        ok={getParam(params, "ok")}
      />
    </>
  );
}