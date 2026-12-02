import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const career = messages[locale].career;
  return {
    title: career.title,
    description: career.intro,
    alternates: { canonical: "/career" },
  };
}

export default async function CareerPage() {
  const locale = await getLocale();
  const career = messages[locale].career;
  return (
    <LegalPage
      eyebrow={career.eyebrow}
      title={career.title}
      intro={career.intro}
      updated={locale === "en" ? "2 December 2026" : "2 ديسمبر 2026"}
      sections={[
        { heading: career.everyoneTitle, list: career.everyone },
        { heading: career.seatsTitle, list: career.seats },
        { heading: career.knowTitle, list: career.know },
      ]}
    />
  );
}
