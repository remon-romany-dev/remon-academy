import Link from "next/link";
import { diplomaTotals, type Goal } from "@/content/paths";
import { courseBySlug, formatEgp } from "@/content/site";
import { Reveal } from "@/components/ui/reveal";
import { getLocale } from "@/i18n/locale";
import { localizeCourse, localizeDiplomas, localizeGoals } from "@/i18n/localize";
import { messages } from "@/i18n/messages";

function pathBody(
  goal: Goal,
  locale: "ar" | "en",
  startFrom: string,
  chooseField: string,
) {
  switch (goal.mode) {
    case "choices":
      return (
        <div className="mt-5">
          <p className="text-sm font-bold text-muted">{chooseField}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {goal.steps.map((step) => {
              const fileCourse = courseBySlug(step.slug);
              const course = fileCourse ? localizeCourse(fileCourse, locale) : undefined;
              if (!course) {
                return null;
              }
              return (
                <li key={step.slug}>
                  <Link
                    href={`/courses/${step.slug}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-bold hover:border-accent hover:text-accent"
                  >
                    {course.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      );
    case "sequence": {
      const firstCourse = courseBySlug(goal.steps[0]?.slug ?? "");
      const startCourse = firstCourse ? localizeCourse(firstCourse, locale) : undefined;
      if (!startCourse) {
        return null;
      }
      return (
        <p className="mt-5 text-base">
          <span className="text-muted">{startFrom} </span>
          <Link href={`/courses/${startCourse.slug}`} className="font-bold hover:text-accent">
            {startCourse.title}
          </Link>
        </p>
      );
    }
    default: {
      const exhaustive: never = goal.mode;
      return exhaustive;
    }
  }
}

export async function StartPaths() {
  const locale = await getLocale();
  const m = messages[locale];
  const goals = localizeGoals(locale);
  return (
    <section id="start" className="defer mx-auto max-w-7xl px-5 py-16 md:px-8">
      <Reveal className="mb-8 max-w-2xl">
        <p className="mb-3 text-base font-bold text-accent">{m.paths.eyebrow}</p>
        <h2 className="font-display text-4xl leading-tight font-black sm:text-5xl">{m.paths.title}</h2>
      </Reveal>
      <div className="grid gap-4 lg:grid-cols-3">
        {goals.map((goal) => (
          <article key={goal.slug} className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6">
            <h3 className="font-display text-3xl font-black">{goal.title}</h3>
            <p className="mt-2 text-muted">{goal.line}</p>
            <p className="mt-4 text-base leading-7">{goal.outcome}</p>
            {pathBody(goal, locale, m.paths.startFrom, m.paths.chooseField)}
            <div className="mt-auto pt-6">
              <Link
                href={`/goals/${goal.slug}`}
                className="inline-flex min-h-12 w-fit items-center rounded-full bg-accent px-6 font-bold text-accent-ink"
              >
                {m.paths.see}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export async function Bundles() {
  const locale = await getLocale();
  const m = messages[locale];
  const diplomas = localizeDiplomas(locale);
  return (
    <section id="bundles" className="defer border-t border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <Reveal className="mb-8 max-w-2xl">
          <p className="mb-3 text-base font-bold text-accent">{m.bundles.eyebrow}</p>
          <h2 className="font-display text-4xl leading-tight font-black sm:text-5xl">{m.bundles.title}</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {diplomas.map((diploma) => {
            const items = diploma.slugs
              .map((slug) => courseBySlug(slug))
              .filter((course) => course !== undefined)
              .map((course) => localizeCourse(course, locale));
            const money = diplomaTotals(
              items.map((course) => course.priceEgp),
              diploma.save,
            );
            return (
              <article key={diploma.slug} className="rounded-3xl border border-line bg-background p-7">
                <h3 className="font-display text-3xl font-black">
                  <Link href={`/diplomas/${diploma.slug}`} className="hover:text-accent">
                    {diploma.title}
                  </Link>
                </h3>
                <ul className="mt-4 space-y-1 text-muted">
                  {items.map((course) => (
                    <li key={course.slug}>{course.title}</li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-muted">
                  <span className="line-through">{formatEgp(money.sum)}</span>
                  <span className="ms-2 font-display text-3xl font-black text-foreground">{formatEgp(money.price)} {m.bundles.currency}</span>
                </p>
                <p className="mt-1 text-sm font-bold text-accent">{m.bundles.save} {formatEgp(diploma.save)} {m.bundles.currency}</p>
                <form action="/api/book" method="post" className="mt-6">
                  <input type="hidden" name="kind" value="bundle" />
                  <input type="hidden" name="title" value={diploma.title} />
                  <input type="hidden" name="price" value={money.price} />
                  <button type="submit" className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-bold text-accent-ink">
                    {m.bundles.book}
                  </button>
                </form>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
