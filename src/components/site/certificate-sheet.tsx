import { LogoMark } from "@/components/site/logo";
import { formatCertificateDate, type IssuedCertificate } from "@/lib/certificates";
import { SITE_NAME, SITE_URL } from "@/content/site";
import { getCatalog } from "@/lib/catalog";
import type { Locale } from "@/i18n/locale";
import { localizeCourse } from "@/i18n/localize";

export async function CertificateSheet({ certificate, locale = "ar" }: { certificate: IssuedCertificate; locale?: Locale }) {
  const found = (await getCatalog()).find((course) => course.slug === certificate.courseSlug);
  const courseTitle = found ? localizeCourse(found, locale).title : certificate.courseTitle;
  const english = locale === "en";
  return (
    <article className="rounded-3xl border border-accent bg-surface p-8 text-center sm:p-12">
      <div className="flex justify-center">
        <LogoMark size={48} />
      </div>
      <p className="mt-4 text-sm font-bold text-accent">{english ? "Remon Academy" : SITE_NAME}</p>
      <h1 className="font-display mt-4 text-4xl font-black">{english ? "Certificate of completion" : "شهادة إتمام"}</h1>
      <p className="mt-6 text-lg leading-8">
        {english ? (
          <>
            This certifies that <strong>{certificate.studentName}</strong> completed <strong>{courseTitle}</strong> and submitted the final project.
          </>
        ) : (
          <>
            نشهد أن <strong>{certificate.studentName}</strong> أتمّ كورس <strong>{courseTitle}</strong> وسلّم المشروع النهائي.
          </>
        )}
      </p>
      {certificate.projectUrl ? (
        <div className="mx-auto mt-6 max-w-lg rounded-2xl border border-line px-5 py-4">
          <p className="text-sm font-bold">{english ? "Final project" : "المشروع النهائي"}</p>
          <a href={certificate.projectUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block break-all font-bold text-accent" dir="ltr">
            {certificate.projectUrl}
          </a>
        </div>
      ) : null}
      <p className="mt-3 text-sm text-muted">{formatCertificateDate(certificate.issuedAt, locale)}</p>
      <p className="mt-8 text-sm font-bold">{english ? "Verification number" : "رقم التحقق"}</p>
      <p className="mt-1 font-mono text-xl font-bold text-accent" dir="ltr">
        {certificate.code}
      </p>
      <p className="mt-2 text-sm text-muted" dir="ltr">
        {SITE_URL}/verify/{certificate.code}
      </p>
      <p className="mt-8 text-sm text-muted">{english ? "Remon Romany · founder" : "ريمون رومانى · مؤسس الأكاديمية"}</p>
    </article>
  );
}
