import { Container } from "@/components/site/Container";
import { PageHeader } from "@/components/site/PageHeader";
import {
  OpportunityList,
  type Opportunity,
  type OpportunityFilters,
} from "@/components/opportunities/OpportunityList";
import { getParam, type SearchParams } from "@/lib/params";
import { getOpportunities } from "@/lib/data/academic";

function filterInternships(
  items: Opportunity[],
  filters: OpportunityFilters,
): Opportunity[] {
  let result = items.filter((item) => item.type === "INTERNSHIP");
  const q = filters.q.trim().toLowerCase();
  if (q) {
    result = result.filter(
      (item) =>
        item.company.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        (item.description ?? "").toLowerCase().includes(q),
    );
  }
  if (filters.location) {
    result = result.filter((item) =>
      (item.location ?? "")
        .toLowerCase()
        .includes(filters.location.toLowerCase()),
    );
  }
  if (filters.batch) {
    result = result.filter((item) =>
      (item.batch ?? "").toLowerCase().includes(filters.batch.toLowerCase()),
    );
  }
  return [...result].sort((a, b) => {
    if (filters.sort === "deadline") {
      return (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999");
    }
    if (filters.sort === "newest") {
      return b.id.localeCompare(a.id);
    }
    return Number(b.featured) - Number(a.featured);
  });
}

export default async function InternshipsPage({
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
  const opportunities = filterInternships(await getOpportunities(), filters);

  return (
    <>
      <PageHeader
        badge="Internships"
        title="Internship Opportunities"
        description="Training programs, internships and student hiring updates for BBA and BCA students."
      />
      <OpportunityList
        action="/internships"
        filters={filters}
        opportunities={opportunities}
      />
    </>
  );
}