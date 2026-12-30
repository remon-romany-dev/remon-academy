import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { tracks } from "@/content/site";
import { getCatalog } from "@/lib/catalog";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export async function Stats() {
  const locale = await getLocale();
  const m = messages[locale].stats;
  const courseCount = (await getCatalog()).length;
  return (
    <section aria-label={locale === "ar" ? "أرقام عن أكاديمية ريمون" : "Remon Academy figures"} className="border-y border-line bg-surface/50">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 py-10 md:px-8 lg:grid-cols-4">
        <Reveal className="flex flex-col-reverse px-2 text-center lg:border-e lg:border-line">
          <dt className="mt-1 text-base text-muted">{m.years}</dt>
          <dd className="font-display text-5xl font-black text-accent sm:text-6xl">
            <CountUp to={7} suffix="+" />
          </dd>
        </Reveal>
        <Reveal delay={90} className="flex flex-col-reverse px-2 text-center lg:border-e lg:border-line">
          <dt className="mt-1 text-base text-muted">{m.projects}</dt>
          <dd className="font-display text-5xl font-black text-accent sm:text-6xl">
            <CountUp to={30} suffix="+" />
          </dd>
        </Reveal>
        <Reveal delay={180} className="flex flex-col-reverse px-2 text-center lg:border-e lg:border-line">
          <dt className="mt-1 text-base text-muted">{m.tracks}</dt>
          <dd className="font-display text-5xl font-black text-accent sm:text-6xl">
            <CountUp to={tracks.length} />
          </dd>
        </Reveal>
        <Reveal delay={270} className="flex flex-col-reverse px-2 text-center">
          <dt className="mt-1 text-base text-muted">{m.courses}</dt>
          <dd className="font-display text-5xl font-black text-accent sm:text-6xl">
            <CountUp to={courseCount} />
          </dd>
        </Reveal>
      </dl>
    </section>
  );
}
