import { Container } from "@/components/site/Container";
import { PageHeader } from "@/components/site/PageHeader";
import {
  OpportunityList,
  type Opportunity,
  type OpportunityFilters,
} from "@/components/opportunities/OpportunityList";
import { getParam, type SearchParams } from "@/lib/params";
import { getOpportunities } from "@/lib/data/academic";
import type { OpportunityType } from "@/lib/types";

function filterOpportunities(
  items: Opportunity[],
  filters: OpportunityFilters,
  type?: OpportunityType,
): Opportunity[] {
  let result = type ? items.filter((item) => item.type === type) : items;
  const q = filters.q.trim().toLowerCase();
  if (q) {
    result = result.filter(
      (item) =>
        item.company.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        (item.description ?? "").toLowerCase().includes(q),
    );
  }
  if (filters.course) {
    result = result.filter((item) =>
      (item.eligibleCourses ?? "")
        .toLowerCase()
        .includes(filters.course.toLowerCase()),
    );
  }
  if (filters.batch) {
    result = result.filter((item) =>
      (item.batch ?? "").toLowerCase().includes(filters.batch.toLowerCase()),
    );
  }
  if (filters.location) {
    result = result.filter((item) =>
      (item.location ?? "")
        .toLowerCase()
        .includes(filters.location.toLowerCase()),
    );
  }
  return [...result].sort((a, b) => {
    if (filters.sort === "newest") {
      return b.id.localeCompare(a.id);
    }
    if (filters.sort === "deadline") {
      return (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999");
    }
    return Number(b.featured) - Number(a.featured);
  });
}

export default async function PlacementsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const filters: OpportunityFilters = {
    q: getParam(params, "q") ?? "",
    course: getParam(params, "course") ?? "",
    batch: getParam(params, "batch") ?? "",
    location: getParam(params, "location") ?? "",
    sort: getParam(params, "sort") ?? "featured",
  };
  const opportunities = filterOpportunities(
    await getOpportunities(),
    filters,
    "PLACEMENT",
  );

  return (
    <>
      <PageHeader
        badge="Placements"
        title="Placement Opportunities"
        description="Full-time roles and graduate hiring updates for BBA and BCA students."
      />
      <OpportunityList
        action="/placements"
        filters={filters}
        opportunities={opportunities}
      />
    </>
  );
}