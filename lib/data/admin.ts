import { cache } from "react";
import { prisma } from "@/lib/prisma";
import type { Course, OpportunityType, ResourceType } from "@/lib/types";

export type AdminSubject = {
  id: string;
  name: string;
  code: string | null;
  course: Course;
  semester: number;
  active: boolean;
  resourceCount: number;
};

export type AdminResource = {
  id: string;
  title: string;
  course: Course;
  semester: number;
  subjectId: string | null;
  subjectName: string | null;
  type: ResourceType;
  sessionYear: string | null;
  fileUrl: string | null;
  description: string | null;
  downloadCount: number;
  featured: boolean;
  active: boolean;
  createdAt: string | null;
};

export type AdminNotice = {
  id: string;
  title: string;
  content: string | null;
  category: string | null;
  externalUrl: string | null;
  noticeDate: string | null;
  pinned: boolean;
  active: boolean;
  createdAt: string | null;
};

export type AdminOpportunity = {
  id: string;
  type: OpportunityType;
  company: string;
  role: string;
  location: string | null;
  batch: string | null;
  eligibleCourses: string | null;
  eligibility: string | null;
  applyUrl: string | null;
  deadline: string | null;
  description: string | null;
  featured: boolean;
  active: boolean;
  createdAt: string | null;
};

export type RecordCounts = {
  subjects: number;
  activeSubjects: number;
  resources: number;
  activeResources: number;
  notices: number;
  activeNotices: number;
  placements: number;
  internships: number;
  downloads: number;
};

export type AdminOverview = RecordCounts & {
  recentResources: { id: string; title: string; createdAt: string | null }[];
  recentNotices: { id: string; title: string; createdAt: string | null }[];
  recentDownloads: {
    id: string;
    resourceTitle: string;
    downloadedAt: string;
  }[];
};

type CountRow = {
  subjects: number;
  active_subjects: number;
  resources: number;
  active_resources: number;
  notices: number;
  active_notices: number;
  placements: number;
  internships: number;
  downloads: number;
};

// Admin reads are never cached across requests: the dashboard must always show
// fresh data. React's cache() only de-duplicates repeated calls inside a single
// render pass.
export const getRecordCounts = cache(async (): Promise<RecordCounts> => {
  const rows = await prisma.$queryRawUnsafe<CountRow[]>(`
    select
      (select count(*)::int from "subject") as subjects,
      (select count(*)::int from "subject" where "active" = true) as active_subjects,
      (select count(*)::int from "academic_resource") as resources,
      (select count(*)::int from "academic_resource" where "active" = true) as active_resources,
      (select count(*)::int from "notice") as notices,
      (select count(*)::int from "notice" where "active" = true) as active_notices,
      (select count(*)::int from "opportunity" where "type" = 'PLACEMENT') as placements,
      (select count(*)::int from "opportunity" where "type" = 'INTERNSHIP') as internships,
      (select count(*)::int from "download_events") as downloads
  `);

  const row = rows[0];
  return {
    subjects: row?.subjects ?? 0,
    activeSubjects: row?.active_subjects ?? 0,
    resources: row?.resources ?? 0,
    activeResources: row?.active_resources ?? 0,
    notices: row?.notices ?? 0,
    activeNotices: row?.active_notices ?? 0,
    placements: row?.placements ?? 0,
    internships: row?.internships ?? 0,
    downloads: row?.downloads ?? 0,
  };
});

export const getAdminOverview = cache(async (): Promise<AdminOverview> => {
  const [counts, recentResources, recentNotices, recentDownloads] =
    await Promise.all([
      getRecordCounts(),
      prisma.academicResource.findMany({
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        take: 5,
        select: { id: true, title: true, createdAt: true },
      }),
      prisma.notice.findMany({
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        take: 5,
        select: { id: true, title: true, createdAt: true },
      }),
      prisma.downloadEvent.findMany({
        orderBy: { downloadedAt: "desc" },
        take: 5,
        select: { id: true, resourceTitle: true, downloadedAt: true },
      }),
    ]);

  return {
    ...counts,
    recentResources: recentResources.map((row) => ({
      id: row.id.toString(),
      title: row.title,
      createdAt: row.createdAt ? row.createdAt.toISOString() : null,
    })),
    recentNotices: recentNotices.map((row) => ({
      id: row.id.toString(),
      title: row.title,
      createdAt: row.createdAt ? row.createdAt.toISOString() : null,
    })),
    recentDownloads: recentDownloads.map((row) => ({
      id: row.id.toString(),
      resourceTitle: row.resourceTitle,
      downloadedAt: row.downloadedAt.toISOString(),
    })),
  };
});

export const listSubjects = cache(async (): Promise<AdminSubject[]> => {
  const rows = await prisma.subject.findMany({
    orderBy: [{ course: "asc" }, { semester: "asc" }, { name: "asc" }],
    include: { _count: { select: { resources: true } } },
  });
  return rows.map((row) => ({
    id: row.id.toString(),
    name: row.name,
    code: row.code,
    course: row.course,
    semester: row.semester,
    active: row.active,
    resourceCount: row._count.resources,
  }));
});

export const listResources = cache(async (): Promise<AdminResource[]> => {
  const rows = await prisma.academicResource.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    include: { subject: { select: { name: true } } },
  });
  return rows.map((row) => ({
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
  }));
});

export const listNotices = cache(async (): Promise<AdminNotice[]> => {
  const rows = await prisma.notice.findMany({
    orderBy: [{ pinned: "desc" }, { noticeDate: "desc" }, { id: "desc" }],
  });
  return rows.map((row) => ({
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
    createdAt: row.createdAt ? row.createdAt.toISOString() : null,
  }));
});

export const listOpportunities = cache(
  async (type?: OpportunityType): Promise<AdminOpportunity[]> => {
  const rows = await prisma.opportunity.findMany({
    where: type ? { type } : undefined,
    orderBy: [{ type: "asc" }, { featured: "desc" }, { id: "desc" }],
  });
  return rows.map((row) => ({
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
    createdAt: row.createdAt ? row.createdAt.toISOString() : null,
  }));
  },
);

export const subjectOptions = cache(async (): Promise<
  { id: string; name: string; course: Course; semester: number }[]
> => {
  const rows = await prisma.subject.findMany({
    where: { active: true },
    orderBy: [{ course: "asc" }, { semester: "asc" }, { name: "asc" }],
    select: { id: true, name: true, course: true, semester: true },
  });
  return rows.map((row) => ({
    id: row.id.toString(),
    name: row.name,
    course: row.course,
    semester: row.semester,
  }));
});

export const courseSemesterStats = cache(async (): Promise<
  { course: Course; semester: number; subjects: number; resources: number }[]
> => {
  const [subjects, resources] = await Promise.all([
    prisma.subject.groupBy({
      by: ["course", "semester"],
      _count: { _all: true },
    }),
    prisma.academicResource.groupBy({
      by: ["course", "semester"],
      _count: { _all: true },
    }),
  ]);

  const map = new Map<
    string,
    { course: Course; semester: number; subjects: number; resources: number }
  >();
  for (const row of subjects) {
    const key = `${row.course}-${row.semester}`;
    map.set(key, {
      course: row.course,
      semester: row.semester,
      subjects: row._count._all,
      resources: 0,
    });
  }
  for (const row of resources) {
    const key = `${row.course}-${row.semester}`;
    const current =
      map.get(key) ??
      { course: row.course, semester: row.semester, subjects: 0, resources: 0 };
    current.resources = row._count._all;
    map.set(key, current);
  }

  return [...map.values()].sort(
    (a, b) => a.course.localeCompare(b.course) || a.semester - b.semester,
  );
});