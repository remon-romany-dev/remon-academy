import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/site/page-frame";
import { PathCourse } from "@/components/site/path-course";
import { kidsSlugs } from "@/content/paths";
import { getCatalog } from "@/lib/catalog";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

const notes = {
  ar: {
    "programming-kids": "منطق وألعاب بسيطة. مش دبلومة برمجة.",
    "graphics-kids": "ألوان ورسم رقمي. مش دبلومة جرافيك.",
    "ai-for-kids": "مشاريع صورة وقصة، مع قواعد إيه اللي ما يتبعتش.",
  },
  en: {
    "programming-kids": "Logic and simple games. This is not the programming diploma.",
    "graphics-kids": "Color and digital drawing. This is not the graphic design diploma.",
    "ai-for-kids": "Picture and story projects, with rules about what should not be shared.",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "en" ? "Kids courses" : "كورسات الأطفال",
    description:
      locale === "en"
        ? "Programming, drawing, and AI for children, with a parent in the class. This is not a job path."
        : "برمجة ورسم وذكاء اصطناعي للأطفال، مع متابعة ولي الأمر. مش مسار شغل.",
    alternates: { canonical: "/kids" },
  };
}

export default async function KidsPage() {
  const locale = await getLocale();
  const m = messages[locale];
  const catalog = await getCatalog();
  const courses = kidsSlugs.flatMap((slug) => {
    const course = catalog.find((item) => item.slug === slug);
    return course ? [{ course, note: notes[locale][slug] }] : [];
  });
  if (courses.length !== kidsSlugs.length) {
    notFound();
  }

  return (
    <PageFrame wide>
      <p className="text-base font-bold text-accent">{m.nav.kids}</p>
      <h1 className="font-display mt-3 text-4xl font-black sm:text-5xl">{m.paths.kids}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        {locale === "ar"
          ? "تلات كورسات قصيرة للأطفال، مع ولي الأمر في الحصة. هنا طارق بتدرّسها. دي مش طريق شغل ومش دبلومة كبار."
          : "Three short courses for children, with a parent in the class. Hana Tarek teaches them. This is not a job path and not an adult diploma."}
      </p>
      <ul className="mt-10 space-y-4">
        {courses.map((item) => (
          <li key={item.course.slug}>
            <PathCourse course={item.course} note={item.note} />
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}
