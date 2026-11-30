import { Container } from "@/components/site/Container";
import { EmptyState } from "@/components/home/EmptyState";
import { OpportunityCard } from "@/components/home/OpportunityCard";
import {
  FilterBar,
  controlClass,
  labelClass,
} from "@/components/filters/FilterBar";

export type Opportunity = {
  id: string;
  type: "PLACEMENT" | "INTERNSHIP";
  role: string;
  company: string;
  location?: string | null;
  batch?: string | null;
  eligibleCourses?: string | null;
  deadline?: string | null;
  description?: string | null;
  featured?: boolean;
  applyUrl?: string | null;
};

export type OpportunityFilters = {
  q: string;
  course: string;
  batch: string;
  location: string;
  sort: string;
};

type OpportunityListProps = {
  action: string;
  filters: OpportunityFilters;
  opportunities: Opportunity[];
  showTypeFilter?: boolean;
};

export function OpportunityList({
  action,
  filters,
  opportunities,
  showTypeFilter = false,
}: OpportunityListProps) {
  return (
    <section className="bg-cream-50/40">
      <Container className="py-10">
        <FilterBar action={action}>
          <div className="col-span-2 sm:col-span-1">
            <label className={labelClass} htmlFor="q">
              Search
            </label>
            <input
              id="q"
              name="q"
              defaultValue={filters.q}
              placeholder="Search company, role, skill"
              className={controlClass}
            />
          </div>
          {showTypeFilter ? (
            <div>
              <label className={labelClass} htmlFor="type">
                Type
              </label>
              <select
                id="type"
                name="type"
                defaultValue=""
                className={controlClass}
              >
                <option value="">All Types</option>
                <option value="PLACEMENT">PLACEMENT</option>
                <option value="INTERNSHIP">INTERNSHIP</option>
              </select>
            </div>
          ) : null}
          <div>
            <label className={labelClass} htmlFor="course">
              Course
            </label>
            <input
              id="course"
              name="course"
              defaultValue={filters.course}
              placeholder="BBA / BCA"
              className={controlClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="batch">
              Batch
            </label>
            <input
              id="batch"
              name="batch"
              defaultValue={filters.batch}
              placeholder="2026 / 2027"
              className={controlClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="location">
              Location
            </label>
            <input
              id="location"
              name="location"
              defaultValue={filters.location}
              placeholder="Ranchi / Remote"
              className={controlClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="sort">
              Sort
            </label>
            <select
              id="sort"
              name="sort"
              defaultValue={filters.sort || "featured"}
              className={controlClass}
            >
              <option value="featured">Featured First</option>
              <option value="newest">Newest First</option>
              <option value="deadline">Deadline Soonest</option>
            </select>
          </div>
        </FilterBar>

        <p className="mt-8 text-sm text-slate-500">
          <strong className="text-slate-900">{opportunities.length}</strong>{" "}
          matching opportunity/opportunities
        </p>

        <div className="mt-6">
          {opportunities.length === 0 ? (
            <EmptyState
              title="No matching opportunities"
              description="Try changing or clearing one or more filters. Opportunities will appear here once the administrator adds them."
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {opportunities.map((opportunity) => (
                <OpportunityCard
                  key={opportunity.id}
                  type={opportunity.type}
                  role={opportunity.role}
                  company={opportunity.company}
                  location={opportunity.location}
                  batch={opportunity.batch}
                  eligibleCourses={opportunity.eligibleCourses}
                  deadline={opportunity.deadline}
                  description={opportunity.description}
                  featured={opportunity.featured}
                  detailHref={`/opportunity/${opportunity.id}`}
                  applyUrl={opportunity.applyUrl}
                />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}