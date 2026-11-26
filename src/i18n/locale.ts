import { cache } from "react";
import { cookies, headers } from "next/headers";

export type Locale = "ar" | "en";

export function localeFromAccept(header: string): Locale {
  const ranked = header
    .split(",")
    .map((part) => {
      const [tagRaw, ...params] = part.trim().split(";");
      const qRaw = params.map((item) => item.trim()).find((item) => item.startsWith("q="));
      const q = qRaw ? Number(qRaw.slice(2)) : 1;
      return { tag: tagRaw.toLowerCase(), q: Number.isFinite(q) ? q : 0 };
    })
    .filter((item) => item.tag.length > 0)
    .sort((a, b) => b.q - a.q);

  for (const item of ranked) {
    if (item.tag.startsWith("ar")) {
      return "ar";
    }
    if (item.tag.startsWith("en")) {
      return "en";
    }
  }
  return ranked.length === 0 ? "ar" : "en";
}

export const getLocale = cache(async (): Promise<Locale> => {
  const saved = (await cookies()).get("lang")?.value;
  if (saved === "ar" || saved === "en") {
    return saved;
  }
  const accept = (await headers()).get("accept-language") ?? "";
  return localeFromAccept(accept);
});
