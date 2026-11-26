import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/site/page-frame";
import { CertificateSheet } from "@/components/site/certificate-sheet";
import { requireUser } from "@/lib/guards";
import { issueCertificate } from "@/lib/certificates";
import { getLocale } from "@/i18n/locale";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const english = (await getLocale()) === "en";
  return { title: english ? "Certificate of completion" : "شهادة الإتمام", robots: { index: false, follow: false } };
}

export default async function CertificatePage({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const session = await requireUser();
  const { slug } = await params;
  const locale = await getLocale();
  const english = locale === "en";
  const certificate = await issueCertificate(session.user.id, slug);
  if (!certificate) {
    notFound();
  }

  return (
    <PageFrame>
      <CertificateSheet certificate={certificate} locale={locale} />
      <p className="mt-6 text-center text-sm text-muted print:hidden">
        <a href={`/certificates/${certificate.code}/pdf`} className="font-bold text-accent">
          {english ? "Download PDF" : "نزّل PDF"}
        </a>
        <span className="mx-2">·</span>
        <Link href={`/verify/${certificate.code}`} className="font-bold text-accent">
          {english ? "Verification page" : "صفحة التحقق"}
        </Link>
        <span className="mx-2">·</span>
        <Link href="/account" className="font-bold text-accent">
          {english ? "Back to my account" : "رجوع لحسابي"}
        </Link>
      </p>
    </PageFrame>
  );
}
