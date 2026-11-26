import Link from "next/link";
import { diplomaTotals } from "@/content/paths";
import { courseBySlug, formatEgp } from "@/content/site";
import { Reveal } from "@/components/ui/reveal";
import { getLocale } from "@/i18n/locale";
import { localizeCourse, localizeDiplomas, localizeGoals } from "@/i18n/localize";
import { messages } from "@/i18n/messages";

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
          <article key={goal.slug} className="rounded-3xl border border-line bg-surface p-6">
            <h3 className="font-display text-3xl font-black">{goal.title}</h3>
            <p className="mt-2 text-muted">{goal.line}</p>
            <ul className="mt-5 space-y-2">
              {goal.steps.map((step) => {
                const fileCourse = courseBySlug(step.slug);
                const course = fileCourse ? localizeCourse(fileCourse, locale) : undefined;
                if (!course) {
                  return null;
                }
                return (
                  <li key={step.slug}>
                    <Link href={`/courses/${step.slug}`} className="font-bold hover:text-accent">
                      {course.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href={`/goals/${goal.slug}`} className="mt-5 inline-flex font-bold text-accent">
              {m.paths.see}
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-6 text-base">
        <Link href="/kids" className="font-bold text-accent">
          {m.paths.kids}
        </Link>
      </p>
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
