import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { getLocale } from "@/i18n/locale";
import { localizeGoals } from "@/i18n/localize";
import { messages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "en" ? "Career paths" : "طريق الشغل",
    description:
      locale === "en"
        ? "Choose a beginner, developer, or IT path. Each path is courses in order, not a list without a goal."
        : "اختار طريق مبتدئ أو مطوّر أو IT. كل طريق كورسات بالترتيب، مش قائمة من غير هدف.",
    alternates: { canonical: "/goals" },
  };
}

export default async function GoalsPage() {
  const locale = await getLocale();
  const goals = localizeGoals(locale);
  const m = messages[locale];
  return (
    <PageFrame wide>
      <p className="text-base font-bold text-accent">{m.paths.eyebrow}</p>
      <h1 className="font-display mt-3 text-4xl font-black sm:text-5xl">{m.paths.title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        {locale === "ar"
          ? "ثلاث طرق: لسه بتختار، عايز تشتغل مطوّر، أو عايز دعم فني وشبكات. كل طريق فيه كورسات مترتبة."
          : "Three paths: still choosing, aiming for developer work, or aiming for support and networks."}
      </p>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {goals.map((goal) => (
          <li key={goal.slug}>
            <Link href={`/goals/${goal.slug}`} className="block h-full rounded-3xl border border-line bg-surface p-6 hover:border-accent">
              <h2 className="font-display text-3xl font-black">{goal.title}</h2>
              <p className="mt-2 text-muted">{goal.line}</p>
              <p className="mt-4 text-sm leading-7">{goal.outcome}</p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-base">
        <Link href="/kids" className="font-bold text-accent">
          {m.paths.kids}
        </Link>
        <span className="mx-3 text-muted">·</span>
        <Link href="/diplomas" className="font-bold text-accent">
          {m.nav.diplomas}
        </Link>
      </p>
    </PageFrame>
  );
}
