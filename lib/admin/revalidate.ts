import { revalidatePath, revalidateTag } from "next/cache";
import { PUBLIC_DATA_TAG } from "@/lib/cache";

export function revalidatePublic(): void {
  revalidateTag(PUBLIC_DATA_TAG);
  revalidatePath("/");
}

export function revalidateAdmin(path: string): void {
  revalidatePath(path);
  revalidatePublic();
}