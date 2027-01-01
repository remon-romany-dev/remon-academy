import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/site/catalog";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { TrackHashRedirect } from "@/components/site/track-hash-redirect";
import { trackFromQuery } from "@/content/site";
import { getLocale } from "@/i18n/locale";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "en" ? "Courses" : "الكورسات",
    description:
      locale === "en"
        ? "All Remon Academy courses in programming, design, marketing, AI, IT, data analysis, and data science."
        : "كل كورسات أكاديمية ريمون في البرمجة والتصميم والتسويق والذكاء الاصطناعي وIT وتحليل البيانات وعلم البيانات.",
    alternates: { canonical: "/courses" },
  };
}

async function CourseListing({
  searchParams,
}: {
  searchParams: Promise<{ track?: string | string[] }>;
}) {
  const track = trackFromQuery((await searchParams).track);
  return <Catalog listing track={track} />;
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string | string[] }>;
}) {
  const locale = await getLocale();
  return (
    <>
      <SiteHeader />
      <main className="pt-16">
        <Suspense
          fallback={
            <p className="mx-auto max-w-7xl px-5 py-20 text-lg text-muted md:px-8">
              {locale === "en" ? "Loading courses…" : "جاري تحميل الكورسات…"}
            </p>
          }
        >
          <TrackHashRedirect />
          <CourseListing searchParams={searchParams} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
