import { revalidatePath } from "next/cache";

export function revalidatePublic(): void {
  revalidatePath("/");
}

export function revalidateAdmin(path: string): void {
  revalidatePath(path);
  revalidatePublic();
}