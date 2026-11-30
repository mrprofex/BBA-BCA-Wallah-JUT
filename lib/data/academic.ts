import { prisma } from "@/lib/prisma";
import type {
  AcademicResource,
  Course,
  Notice,
  Opportunity,
  ResourceType,
  Subject,
} from "@/lib/types";

// Public data source. Reads the live Neon/Prisma tables only — no sample data.

type SubjectRow = {
  id: bigint;
  name: string;
  code: string | null;
  course: Course;
  semester: number;
  active: boolean;
};

type ResourceRow = {
  id: bigint;
  title: string;
  course: Course;
  semester: number;
  subjectId: bigint | null;
  type: ResourceType;
  sessionYear: string | null;
  fileUrl: string | null;
  description: string | null;
  downloadCount: bigint;
  featured: boolean;
  active: boolean;
  createdAt: Date | null;
  subject: { name: string } | null;
};

type NoticeRow = {
  id: bigint;
  title: string;
  content: string | null;
  category: string | null;
  externalUrl: string | null;
  noticeDate: Date | null;
  pinned: boolean;
  active: boolean;
  createdAt: Date | null;
};

type OpportunityRow = {
  id: bigint;
  type: "PLACEMENT" | "INTERNSHIP";
  company: string;
  role: string;
  location: string | null;
  batch: string | null;
  eligibleCourses: string | null;
  eligibility: string | null;
  applyUrl: string | null;
  deadline: Date | null;
  description: string | null;
  featured: boolean;
  active: boolean;
  createdAt: Date | null;
};

function toSubject(row: SubjectRow): Subject {
  return {
    id: row.id.toString(),
    name: row.name,
    code: row.code,
    course: row.course,
    semester: row.semester,
    active: row.active,
  };
}

function toResource(row: ResourceRow): AcademicResource {
  return {
    id: row.id.toString(),
    title: row.title,
    course: row.course,
    semester: row.semester,
    subjectId: row.subjectId ? row.subjectId.toString() : null,
    subjectName: row.subject?.name ?? null,
    type: row.type,
    sessionYear: row.sessionYear,
    fileUrl: row.fileUrl,
    description: row.description,
    downloadCount: Number(row.downloadCount),
    featured: row.featured,
    active: row.active,
    createdAt: row.createdAt ? row.createdAt.toISOString() : null,
  };
}

function toNotice(row: NoticeRow): Notice {
  return {
    id: row.id.toString(),
    title: row.title,
    content: row.content,
    category: row.category,
    externalUrl: row.externalUrl,
    noticeDate: row.noticeDate
      ? row.noticeDate.toISOString().slice(0, 10)
      : null,
    pinned: row.pinned,
    active: row.active,
  };
}

function toOpportunity(row: OpportunityRow): Opportunity {
  return {
    id: row.id.toString(),
    type: row.type,
    company: row.company,
    role: row.role,
    location: row.location,
    batch: row.batch,
    eligibleCourses: row.eligibleCourses,
    eligibility: row.eligibility,
    applyUrl: row.applyUrl,
    deadline: row.deadline ? row.deadline.toISOString().slice(0, 10) : null,
    description: row.description,
    featured: row.featured,
    active: row.active,
  };
}

export async function getSubjects(
  course: Course,
  semester: number,
): Promise<Subject[]> {
  const rows = await prisma.subject.findMany({
    where: { active: true, course, semester },
    orderBy: [{ name: "asc" }],
  });
  return rows.map(toSubject);
}

export async function getSubject(id: string): Promise<Subject | null> {
  if (!/^\d+$/.test(id)) return null;
  const row = await prisma.subject.findFirst({
    where: { id: BigInt(id), active: true },
  });
  return row ? toSubject(row) : null;
}

export async function getResources(): Promise<AcademicResource[]> {
  const rows = await prisma.academicResource.findMany({
    where: { active: true },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }, { id: "desc" }],
    include: { subject: { select: { name: true } } },
  });
  return rows.map(toResource);
}

export async function getResource(id: string): Promise<AcademicResource | null> {
  if (!/^\d+$/.test(id)) return null;
  const row = await prisma.academicResource.findFirst({
    where: { id: BigInt(id), active: true },
    include: { subject: { select: { name: true } } },
  });
  return row ? toResource(row) : null;
}

export async function getNotices(): Promise<Notice[]> {
  const rows = await prisma.notice.findMany({
    where: { active: true },
    orderBy: [{ pinned: "desc" }, { noticeDate: "desc" }, { id: "desc" }],
  });
  return rows.map(toNotice);
}

export async function getOpportunities(): Promise<Opportunity[]> {
  const rows = await prisma.opportunity.findMany({
    where: { active: true },
    orderBy: [{ featured: "desc" }, { deadline: "asc" }, { id: "desc" }],
  });
  return rows.map(toOpportunity);
}