import type { Metadata } from "next";
import { Catalog, CatalogTracks } from "@/components/site/catalog";
import { ContactSection } from "@/components/site/contact-section";
import { Faq } from "@/components/site/faq";
import { Testimonials } from "@/components/site/testimonials";
import { CONTACT } from "@/content/contact";
import { FinalCta } from "@/components/site/final-cta";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { HowItWorks } from "@/components/site/how-it-works";
import { Bundles, StartPaths } from "@/components/site/offers";
import { Instructor } from "@/components/site/instructor";
import { JsonLd } from "@/components/site/json-ld";
import { Stats } from "@/components/site/stats";
import { CursorGlow } from "@/components/ui/cursor-glow";
import { Spotlight } from "@/components/ui/spotlight";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { SITE_URL, type Course } from "@/content/site";
import { getCatalog } from "@/lib/catalog";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

function organizationLd(list: Course[], locale: "ar" | "en") {
  const siteName = locale === "ar" ? "أكاديمية ريمون" : "Remon Academy";
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: siteName,
      alternateName: locale === "ar" ? "Remon Academy" : "أكاديمية ريمون",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      description:
        locale === "ar"
          ? "كورسات برمجة وتصميم وتسويق وذكاء اصطناعي وتحليل بيانات، أونلاين أو في القاعة. كل مسار ليه مدرّبه."
          : "Programming, design, marketing, AI, and data courses, online or in the hall. Each track has its own instructor.",
      founder: {
        "@type": "Person",
        name: "Remon Romany",
        alternateName: "ريمون رومانى",
        url: "https://remonromany.com",
        jobTitle: "Web Developer and Designer",
      },
      sameAs: [CONTACT.linkedin, CONTACT.portfolio],
      email: CONTACT.email,
      telephone: "+201270146047",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+201270146047",
        email: CONTACT.email,
        availableLanguage: ["ar", "en"],
      },
      areaServed: "EG",
      availableLanguage: ["ar", "en"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: siteName,
      inLanguage: locale,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "ItemList",
      name: locale === "ar" ? "كورسات أكاديمية ريمون" : "Remon Academy courses",
      itemListElement: list.map((course, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/courses/${course.slug}`,
        name: course.title,
      })),
    },
  ],
  };
}

export default async function HomePage() {
  const locale = await getLocale();
  const catalog = await getCatalog();
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: messages[locale].faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <>
      <JsonLd data={organizationLd(catalog, locale)} />
      <JsonLd data={faqLd} />
      <ScrollProgress />
      <CursorGlow />
      <Spotlight />
      <SiteHeader />
      <main>
        <Hero />
        <Stats />
        <StartPaths />
        <CatalogTracks />
        <Catalog preview />
        <Bundles />
        <HowItWorks />
        <Instructor />
        <Testimonials />
        <Faq />
        <ContactSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
