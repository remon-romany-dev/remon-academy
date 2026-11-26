"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function setLocale(formData: FormData): Promise<void> {
  const locale = formData.get("locale") === "en" ? "en" : "ar";
  const next = String(formData.get("next") ?? "/");
  const safe = next.startsWith("/") && !next.startsWith("//") ? next : "/";
  (await cookies()).set("lang", locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  redirect(safe);
}
