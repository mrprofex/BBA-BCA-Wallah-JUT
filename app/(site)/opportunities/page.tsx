import { PageHeader } from "@/components/site/PageHeader";
import {
  OpportunityList,
  type Opportunity,
  type OpportunityFilters,
} from "@/components/opportunities/OpportunityList";
import { getParam, type SearchParams } from "@/lib/params";
import { getOpportunities } from "@/lib/data/academic";
import type { OpportunityType } from "@/lib/types";

export default async function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const typeParam = getParam(params, "type");
  const type: OpportunityType | undefined =
    typeParam === "PLACEMENT" || typeParam === "INTERNSHIP"
      ? typeParam
      : undefined;

  const filters: OpportunityFilters = {
    q: getParam(params, "q") ?? "",
    course: getParam(params, "course") ?? "",
    batch: getParam(params, "batch") ?? "",
    location: getParam(params, "location") ?? "",
    sort: getParam(params, "sort") ?? "featured",
  };

  const all = await getOpportunities();
  let opportunities: Opportunity[] = type
    ? all.filter((item) => item.type === type)
    : all;

  const q = filters.q.trim().toLowerCase();
  if (q) {
    opportunities = opportunities.filter(
      (item) =>
        item.company.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q),
    );
  }

  return (
    <>
      <PageHeader
        badge="Career"
        title="Career Opportunities"
        description="Filter placement and internship opportunities by course, batch, location and keyword."
      />
      <OpportunityList
        action="/opportunities"
        filters={filters}
        opportunities={opportunities}
        showTypeFilter
      />
    </>
  );
}