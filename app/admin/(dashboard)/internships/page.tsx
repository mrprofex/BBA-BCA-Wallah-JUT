import { AdminHeader } from "@/components/admin/AdminUI";
import { OpportunitySection } from "@/components/admin/OpportunitySection";
import { listOpportunities } from "@/lib/data/admin";
import { getParam, type SearchParams } from "@/lib/params";

export default async function AdminInternshipsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const items = await listOpportunities("INTERNSHIP");

  return (
    <>
      <AdminHeader
        title="Internships"
        description="Training programs and student internships for BBA and BCA students."
      />
      <OpportunitySection
        type="INTERNSHIP"
        items={items}
        error={getParam(params, "error")}
        ok={getParam(params, "ok")}
      />
    </>
  );
}