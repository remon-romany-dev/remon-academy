import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/site/page-frame";
import { PathCourse } from "@/components/site/path-course";
import { goals, type Goal, type PathStep } from "@/content/paths";
import type { Course } from "@/content/site";
import { getCatalog } from "@/lib/catalog";
import { getLocale } from "@/i18n/locale";
import { localizeDiplomas, localizeGoals } from "@/i18n/localize";
import type { Locale } from "@/i18n/locale";

type GoalPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams(): { slug: string }[] {
  return goals.map((goal) => ({ slug: goal.slug }));
}

export async function generateMetadata({ params }: GoalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const goal = localizeGoals(locale).find((item) => item.slug === slug);
  if (!goal) {
    return { title: locale === "en" ? "Career paths" : "طريق الشغل" };
  }
  return {
    title: locale === "en" ? goal.title : `طريق ${goal.title}`,
    description: goal.outcome,
    alternates: { canonical: `/goals/${goal.slug}` },
  };
}

const noteEn: Record<string, string> = {
  "لو عايز برمجة. الأساس قبل أي ستاك.": "If you want programming. The foundation before any stack.",
  "لو عايز تصميم واجهات.": "If you want interface design.",
  "لو عايز تسويق وإعلانات.": "If you want marketing and ads.",
  "الأساس: منطق، ويب، وجيت.": "The foundation: logic, the web, and Git.",
  "مشروع كامل بواجهة وسيرفر يتقدم بيه.": "A complete project, with an interface and a server, that you can apply with.",
  "نفس الطريق لو السيرفر هيبقى Laravel.": "The same path if the server will be Laravel.",
  "لو الشغل تطبيقات موبايل مش مواقع.": "If the work is mobile apps, not websites.",
  "استخدام الكمبيوتر وملفات المكتب.": "Using a computer and office files.",
  "تجميع الجهاز وتشخيص العطل.": "Building a PC and finding the fault.",
  "شبكة صغيرة قبل CCNA.": "A small network before CCNA.",
  "الخطوة اللي تتقدم بيها على شغل شبكات.": "The step you apply with for network jobs.",
};

function listed(catalog: Course[], steps: PathStep[], locale: Locale): { course: Course; note: string }[] {
  return steps.flatMap((step) => {
    const course = catalog.find((item) => item.slug === step.slug);
    const note = locale === "en" ? (noteEn[step.note] ?? step.note) : step.note;
    return course ? [{ course, note }] : [];
  });
}

function GoalSteps({ goal, catalog, locale }: { goal: Goal; catalog: Course[]; locale: Locale }) {
  const steps = listed(catalog, goal.steps, locale);
  if (steps.length !== goal.steps.length) {
    notFound();
  }
  const choice = goal.mode === "choices";
  return (
    <ol className="mt-10 space-y-4">
      {steps.map((step, index) => (
        <li key={step.course.slug}>
          <PathCourse course={step.course} note={step.note} index={choice ? undefined : index + 1} label={choice ? (locale === "ar" ? "اختيار" : "Choice") : undefined} />
        </li>
      ))}
    </ol>
  );
}

export default async function GoalPage({ params }: GoalPageProps) {
  const { slug } = await params;
  const locale = await getLocale();
  const goal = localizeGoals(locale).find((item) => item.slug === slug);
  if (!goal) {
    notFound();
  }
  const catalog = await getCatalog();
  const extras = goal.extras ? listed(catalog, goal.extras, locale) : [];
  const diploma = goal.diplomaSlug ? localizeDiplomas(locale).find((item) => item.slug === goal.diplomaSlug) : undefined;

  return (
    <PageFrame wide>
      <p className="text-sm text-muted">
        <Link href="/goals" className="font-bold text-accent">
          {locale === "ar" ? "طريق الشغل" : "Career paths"}
        </Link>
      </p>
      <h1 className="font-display mt-3 text-4xl font-black sm:text-5xl">{locale === "ar" ? `طريق ${goal.title}` : goal.title}</h1>
      <p className="mt-3 text-lg text-muted">{goal.line}</p>
      <p className="mt-4 max-w-2xl text-lg leading-8">{goal.outcome}</p>
      {goal.mode === "choices" ? (
        <p className="mt-4 text-base text-muted">{locale === "ar" ? "اختار مجال واحد. مش لازم تاخد التلاتة." : "Pick one field. You do not have to take all three."}</p>
      ) : (
        <p className="mt-4 text-base text-muted">{locale === "ar" ? "بالترتيب. كل كورس له سعره وصفحته، وتقدر تاخدهم باقة لو فيه دبلومة." : "In order. Each course has its own price and page, and you can take them as a diploma bundle."}</p>
      )}
      <GoalSteps goal={goal} catalog={catalog} locale={locale} />
      {extras.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-black">{locale === "ar" ? "لو الاتجاه مختلف" : "If you want a different direction"}</h2>
          <ul className="mt-4 space-y-4">
            {extras.map((step) => (
              <li key={step.course.slug}>
                <PathCourse course={step.course} note={step.note} label={locale === "ar" ? "بديل" : "Alternative"} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {diploma ? (
        <p className="mt-8 text-base">
          <Link href={`/diplomas/${diploma.slug}`} className="font-bold text-accent">
            {locale === "ar" ? `${diploma.title} بخصم على الكورسات دي` : `${diploma.title}, with a discount on these courses`}
          </Link>
        </p>
      ) : null}
    </PageFrame>
  );
}
