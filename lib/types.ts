export type Course = "BCA" | "BBA";

export type ResourceType =
  | "SYLLABUS"
  | "PYQ"
  | "SAMPLE_QUESTION"
  | "NOTES"
  | "EBOOK"
  | "IMPORTANT_QUESTION"
  | "OTHER";

export type Subject = {
  id: string;
  name: string;
  code?: string | null;
  course: Course;
  semester: number;
  active: boolean;
};

export type AcademicResource = {
  id: string;
  title: string;
  course: Course;
  semester: number;
  subjectId?: string | null;
  subjectName?: string | null;
  type: ResourceType;
  sessionYear?: string | null;
  fileUrl?: string | null;
  description?: string | null;
  downloadCount: number;
  featured: boolean;
  active: boolean;
  createdAt?: string | null;
};

export type Notice = {
  id: string;
  title: string;
  content?: string | null;
  category?: string | null;
  externalUrl?: string | null;
  noticeDate?: string | null;
  pinned: boolean;
  active: boolean;
};

export type OpportunityType = "PLACEMENT" | "INTERNSHIP";

export type Opportunity = {
  id: string;
  type: OpportunityType;
  company: string;
  role: string;
  location?: string | null;
  batch?: string | null;
  eligibleCourses?: string | null;
  eligibility?: string | null;
  applyUrl?: string | null;
  deadline?: string | null;
  description?: string | null;
  featured: boolean;
  active: boolean;
};

export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  SYLLABUS: "Syllabus",
  PYQ: "Previous Year Questions",
  SAMPLE_QUESTION: "Sample / Model Questions",
  NOTES: "Notes",
  EBOOK: "E-Books",
  IMPORTANT_QUESTION: "Important Questions",
  OTHER: "Other Resources",
};