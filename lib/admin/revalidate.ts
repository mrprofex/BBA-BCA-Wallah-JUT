import { revalidatePath } from "next/cache";

export function revalidatePublic(): void {
  revalidatePath("/", "layout");
}

export function revalidateAdmin(path: string): void {
  revalidatePath(path);
  revalidatePublic();
}