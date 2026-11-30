import type {
  AcademicResource,
  Course,
  Notice,
  Opportunity,
  Subject,
} from "@/lib/types";

// Data source layer. These collections are intentionally empty until the
// Prisma/Neon data source is wired in. Do not add fake academic content here.

export const subjects: Subject[] = [];
export const resources: AcademicResource[] = [];
export const notices: Notice[] = [];
export const opportunities: Opportunity[] = [];

export function getSubjects(course: Course, semester: number): Subject[] {
  return subjects.filter(
    (subject) =>
      subject.active &&
      subject.course === course &&
      subject.semester === semester,
  );
}

export function getSubject(id: string): Subject | undefined {
  return subjects.find((subject) => subject.id === id && subject.active);
}

export function getResource(id: string): AcademicResource | undefined {
  return resources.find((resource) => resource.id === id && resource.active);
}

export function getResources(): AcademicResource[] {
  return resources.filter((resource) => resource.active);
}

export function getNotices(): Notice[] {
  return notices.filter((notice) => notice.active);
}

export function getOpportunities(): Opportunity[] {
  return opportunities.filter((opportunity) => opportunity.active);
}