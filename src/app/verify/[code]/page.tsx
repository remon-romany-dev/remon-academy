import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { PageFrame } from "@/components/site/page-frame";
import { CertificateSheet } from "@/components/site/certificate-sheet";
import { findCertificate } from "@/lib/certificates";
import { getLocale } from "@/i18n/locale";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const english = (await getLocale()) === "en";
  return { title: english ? "Verification result" : "نتيجة التحقق", robots: { index: false, follow: false } };
}

export default async function VerifyResultPage({ params }: { params: Promise<{ code: string }> }) {
  await connection();
  const { code } = await params;
  const locale = await getLocale();
  const english = locale === "en";
  const certificate = await findCertificate(code);

  return (
    <PageFrame>
      {certificate ? (
        <>
          <p className="mb-6 text-center text-base font-bold text-accent">
            {english ? "This number is valid, and the certificate was issued by the academy." : "الرقم ده صحيح، والشهادة صادرة من الأكاديمية."}
          </p>
          <CertificateSheet certificate={certificate} locale={locale} />
          <p className="mt-6 text-center text-sm print:hidden">
            <a href={`/certificates/${certificate.code}/pdf`} className="font-bold text-accent">
              {english ? "Download PDF" : "نزّل PDF"}
            </a>
          </p>
        </>
      ) : (
        <>
          <h1 className="font-display text-4xl font-black">{english ? "No certificate with that number" : "مفيش شهادة بالرقم ده"}</h1>
          <p className="mt-4 text-lg leading-8 text-muted">
            {english ? "Check the number printed on the certificate, without extra spaces." : "راجع الرقم المكتوب على الشهادة، من غير مسافات زيادة."}
          </p>
          <Link href="/verify" className="mt-6 inline-flex font-bold text-accent">
            {english ? "Try another number" : "جرّب رقم تاني"}
          </Link>
        </>
      )}
    </PageFrame>
  );
}
