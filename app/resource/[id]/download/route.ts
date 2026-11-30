import { NextResponse } from "next/server";
import { getResource } from "@/lib/data/academic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const resource = getResource(id);

  // No file storage is wired yet; safely send students back to the catalog
  // instead of exposing a broken download.
  if (!resource || !resource.fileUrl) {
    return NextResponse.redirect(new URL("/resources", request.url));
  }

  return NextResponse.redirect(new URL(resource.fileUrl, request.url));
}