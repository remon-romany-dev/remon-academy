import { connection } from "next/server";
import { certificatePdf } from "@/lib/certificate-pdf";
import { findCertificate, normalizeCertificateCode } from "@/lib/certificates";
import { getCatalog } from "@/lib/catalog";
import { getLocale } from "@/i18n/locale";
import { localizeCourse } from "@/i18n/localize";
import { allowAttempt, clientIp } from "@/lib/rate-limit";

export async function GET(request: Request, context: { params: Promise<{ code: string }> }): Promise<Response> {
  await connection();
  const { code } = await context.params;
  const locale = await getLocale();
  if (!allowAttempt(`certificate:${clientIp(request.headers)}`, 20, 60_000)) {
    return new Response(locale === "en" ? "Too many requests." : "طلبات كتير. استنى شوية.", { status: 429 });
  }
  if (!normalizeCertificateCode(code)) {
    return new Response(locale === "en" ? "No certificate with that number." : "مفيش شهادة بالرقم ده.", { status: 404 });
  }
  const certificate = await findCertificate(code);
  if (!certificate) {
    return new Response(locale === "en" ? "No certificate with that number." : "مفيش شهادة بالرقم ده.", { status: 404 });
  }
  const found = (await getCatalog()).find((course) => course.slug === certificate.courseSlug);
  const shown = found ? { ...certificate, courseTitle: localizeCourse(found, locale).title } : certificate;
  const bytes = await certificatePdf(shown, locale);
  return new Response(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="certificate-${certificate.code}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
