"use server";

import { redirect } from "next/navigation";
import {
  clearAdminCookie,
  setAdminCookie,
  verifyCredentials,
} from "@/lib/auth/session";

export async function login(formData: FormData): Promise<void> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!verifyCredentials(username, password)) {
    redirect("/admin/login?error=1");
  }

  await setAdminCookie(username);
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await clearAdminCookie();
  redirect("/admin/login");
}