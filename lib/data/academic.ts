import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { PUBLIC_DATA_TAG, PUBLIC_DATA_TTL } from "@/lib/cache";
import type {
  AcademicResource,
  Course,
  Notice,
  Opportunity,
  ResourceType,
  Subject,
} from "@/lib/types";

// Public data source. Reads the live Neon/Prisma tables only — no sample data.
// Reads are cached for a minute and tagged so admin edits invalidate them at
// once (see lib/admin/revalidate.ts).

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

const cacheOptions = { revalidate: PUBLIC_DATA_TTL, tags: [PUBLIC_DATA_TAG] };

export const getSubjects = unstable_cache(
  async (course: Course, semester: number): Promise<Subject[]> => {
    const rows = await prisma.subject.findMany({
      where: { active: true, course, semester },
      orderBy: [{ name: "asc" }],
      select: {
        id: true,
        name: true,
        code: true,
        course: true,
        semester: true,
        active: true,
      },
    });
    return rows.map(toSubject);
  },
  ["public-subjects"],
  cacheOptions,
);

export const getSubject = unstable_cache(
  async (id: string): Promise<Subject | null> => {
    if (!/^\d+$/.test(id)) return null;
    const row = await prisma.subject.findFirst({
      where: { id: BigInt(id), active: true },
      select: {
        id: true,
        name: true,
        code: true,
        course: true,
        semester: true,
        active: true,
      },
    });
    return row ? toSubject(row) : null;
  },
  ["public-subject"],
  cacheOptions,
);

export const getResources = unstable_cache(
  async (): Promise<AcademicResource[]> => {
    const rows = await prisma.academicResource.findMany({
      where: { active: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }, { id: "desc" }],
      select: {
        id: true,
        title: true,
        course: true,
        semester: true,
        subjectId: true,
        type: true,
        sessionYear: true,
        fileUrl: true,
        description: true,
        downloadCount: true,
        featured: true,
        active: true,
        createdAt: true,
        subject: { select: { name: true } },
      },
    });
    return rows.map(toResource);
  },
  ["public-resources"],
  cacheOptions,
);

export const getResource = unstable_cache(
  async (id: string): Promise<AcademicResource | null> => {
    if (!/^\d+$/.test(id)) return null;
    const row = await prisma.academicResource.findFirst({
      where: { id: BigInt(id), active: true },
      select: {
        id: true,
        title: true,
        course: true,
        semester: true,
        subjectId: true,
        type: true,
        sessionYear: true,
        fileUrl: true,
        description: true,
        downloadCount: true,
        featured: true,
        active: true,
        createdAt: true,
        subject: { select: { name: true } },
      },
    });
    return row ? toResource(row) : null;
  },
  ["public-resource"],
  cacheOptions,
);

export const getNotices = unstable_cache(
  async (): Promise<Notice[]> => {
    const rows = await prisma.notice.findMany({
      where: { active: true },
      orderBy: [{ pinned: "desc" }, { noticeDate: "desc" }, { id: "desc" }],
      select: {
        id: true,
        title: true,
        content: true,
        category: true,
        externalUrl: true,
        noticeDate: true,
        pinned: true,
        active: true,
        createdAt: true,
      },
    });
    return rows.map(toNotice);
  },
  ["public-notices"],
  cacheOptions,
);

export const getOpportunities = unstable_cache(
  async (): Promise<Opportunity[]> => {
    const rows = await prisma.opportunity.findMany({
      where: { active: true },
      orderBy: [{ featured: "desc" }, { deadline: "asc" }, { id: "desc" }],
      select: {
        id: true,
        type: true,
        company: true,
        role: true,
        location: true,
        batch: true,
        eligibleCourses: true,
        eligibility: true,
        applyUrl: true,
        deadline: true,
        description: true,
        featured: true,
        active: true,
        createdAt: true,
      },
    });
    return rows.map(toOpportunity);
  },
  ["public-opportunities"],
  cacheOptions,
);