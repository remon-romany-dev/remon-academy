import type { Metadata, Viewport } from "next";
import { Cairo, IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { HashScroll } from "@/components/site/hash-scroll";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { MetaPixel } from "@/components/analytics/meta-pixel";
import { VisitPing } from "@/components/analytics/visit-ping";
import { MotionProvider } from "@/components/ui/motion-provider";
import { SITE_URL } from "@/content/site";
import { getLocale } from "@/i18n/locale";
import "./globals.css";

export const instant = false;

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-plex",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["900"],
  variable: "--font-cairo",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  preload: false,
  variable: "--font-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const siteName = locale === "ar" ? "أكاديمية ريمون" : "Remon Academy";
  const title =
    locale === "ar"
      ? `${siteName} | كورسات برمجة وتصميم وتسويق وذكاء اصطناعي أونلاين وحضوري`
      : `${siteName} | Programming, design, marketing, and AI courses online or in the hall`;
  const description =
    locale === "ar"
      ? "كورسات برمجة وتصميم UI/UX وتسويق رقمي وذكاء اصطناعي وIT وشبكات وتحليل بيانات، أونلاين على Google Meet أو في القاعة."
      : "Programming, UI/UX, digital marketing, AI, IT, networks, and data courses, online on Google Meet or in the hall.";
  return {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${siteName}`,
  },
  description,
  applicationName: siteName,
  authors: [{ name: "Remon Romany", url: "https://remonromany.com" }],
  creator: "Remon Romany",
  keywords: [
    "كورسات برمجة",
    "programming courses Egypt",
    "كورس UI/UX",
    "كورس تسويق رقمي",
    "كورس ذكاء اصطناعي",
    "data analysis course",
    "data science course",
    "Remon Academy",
    "أكاديمية ريمون",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: locale === "ar" ? "ar_EG" : "en_US",
    url: "/",
    siteName,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "education",
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1511",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      className={`${plex.variable} ${cairo.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <MotionProvider>
          <HashScroll />
          {children}
        </MotionProvider>
        <VisitPing />
        <WhatsAppButton />
        {process.env.NEXT_PUBLIC_GA_ID && /^G-[A-Z0-9]+$/i.test(process.env.NEXT_PUBLIC_GA_ID) ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');`}
            </Script>
          </>
        ) : null}
        <MetaPixel />
      </body>
    </html>
  );
}
