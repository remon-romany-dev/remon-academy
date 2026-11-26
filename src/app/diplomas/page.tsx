import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { diplomaTotals } from "@/content/paths";
import { formatEgp, type Course } from "@/content/site";
import { getCatalog } from "@/lib/catalog";
import { getLocale } from "@/i18n/locale";
import { localizeDiplomas } from "@/i18n/localize";
import { messages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "en" ? "Diplomas" : "الدبلومات",
    description:
      locale === "en"
        ? "Course bundles with a clear discount: web developer, support and networks, design and social, and full stack with AI."
        : "باقات كورسات بخصم واضح: مطوّر ويب، دعم وشبكات، تصميم وسوشيال، وفول ستاك مع ذكاء اصطناعي.",
    alternates: { canonical: "/diplomas" },
  };
}

function priced(catalog: Course[], slugs: readonly string[], save: number): { sum: number; price: number } | null {
  const prices = slugs.map((slug) => catalog.find((course) => course.slug === slug)?.priceEgp);
  if (prices.some((price) => price === undefined)) {
    return null;
  }
  return diplomaTotals(prices as number[], save);
}

export default async function DiplomasPage() {
  const locale = await getLocale();
  const m = messages[locale];
  const diplomas = localizeDiplomas(locale);
  const catalog = await getCatalog();
  return (
    <PageFrame wide>
      <p className="text-base font-bold text-accent">{m.bundles.eyebrow}</p>
      <h1 className="font-display mt-3 text-4xl font-black sm:text-5xl">{m.bundles.title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        {locale === "ar"
          ? "الدبلومة تجميع كورسات موجودة. كل كورس يتفتح لوحده بعد الدفع، والباقة تتحجز من صفحتها."
          : "A diploma groups courses that already exist. Each course opens on its own after payment, and the bundle is booked from its page."}
      </p>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {diplomas.map((diploma) => {
          const money = priced(catalog, diploma.slugs, diploma.save);
          return (
            <li key={diploma.slug}>
              <Link href={`/diplomas/${diploma.slug}`} className="block h-full rounded-3xl border border-line bg-surface p-6 hover:border-accent">
                <h2 className="font-display text-3xl font-black">{diploma.title}</h2>
                <p className="mt-2 text-muted">{diploma.line}</p>
                {money ? (
                  <p className="mt-4 text-sm text-muted">
                    <span className="line-through">{formatEgp(money.sum)}</span>
                    <span className="ms-2 font-display text-2xl font-black text-foreground">{formatEgp(money.price)} {m.bundles.currency}</span>
                  </p>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </PageFrame>
  );
}
