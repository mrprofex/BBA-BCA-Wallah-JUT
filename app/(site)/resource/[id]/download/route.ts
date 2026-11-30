import { NextResponse } from "next/server";
import { getResource } from "@/lib/data/academic";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const resource = await getResource(id);

  // No file attached: send students back to the catalog instead of a dead link.
  if (!resource || !resource.fileUrl) {
    return NextResponse.redirect(new URL("/resources", request.url));
  }

  if (/^\d+$/.test(id)) {
    const resourceId = BigInt(id);
    try {
      await prisma.$transaction([
        prisma.academicResource.update({
          where: { id: resourceId },
          data: { downloadCount: { increment: 1 } },
        }),
        prisma.downloadEvent.create({
          data: {
            resourceId,
            resourceTitle: resource.title,
            downloadedAt: new Date(),
          },
        }),
      ]);
    } catch {
      // Never block a download because analytics failed.
    }
  }

  return NextResponse.redirect(new URL(resource.fileUrl, request.url));
}