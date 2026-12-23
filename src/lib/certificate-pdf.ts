import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { PDFDocument } from "pdf-lib";
import type { IssuedCertificate } from "@/lib/certificates";
import { formatCertificateDate } from "@/lib/certificates";
import { SITE_URL } from "@/content/site";
import type { Locale } from "@/i18n/locale";

function xml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function certificateSvg(certificate: IssuedCertificate, locale: Locale): string {
  const english = locale === "en";
  const issued = formatCertificateDate(certificate.issuedAt, locale);
  const verify = `${SITE_URL}/verify/${certificate.code}`;
  const direction = english ? "ltr" : "rtl";
  const academy = english ? "Remon Academy" : "أكاديمية ريمون";
  const heading = english ? "Certificate of completion" : "شهادة إتمام";
  const line1 = english ? "This certifies that" : "نشهد أن";
  const line2 = english ? "completed the course" : "أتمّ كورس";
  const line3 = english ? "and submitted the final project." : "وسلّم المشروع النهائي.";
  const number = english ? "Verification number" : "رقم التحقق";
  const signer = english ? "Remon Romany · founder" : "ريمون رومانى · مؤسس الأكاديمية";
  const projectLabel = english ? "Final project" : "المشروع النهائي";
  const project = certificate.projectUrl
    ? certificate.projectUrl.length > 72
      ? `${certificate.projectUrl.slice(0, 69)}...`
      : certificate.projectUrl
    : "";
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1190" height="1684" viewBox="0 0 595 842">
  <rect width="595" height="842" fill="#101612"/>
  <rect x="28" y="28" width="539" height="786" rx="22" fill="none" stroke="#c6ef4a" stroke-width="3"/>
  <g transform="translate(276 64)">
    <rect width="42" height="42" rx="11" fill="#c6ef4a"/>
    <path d="M9 32H18V23H27V14H35" stroke="#14240f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="35" cy="11" r="2.6" fill="#14240f"/>
  </g>
  <text x="297" y="140" text-anchor="middle" direction="${direction}" font-family="IBM Plex Sans Arabic" font-size="18" font-weight="700" fill="#c6ef4a">${academy}</text>
  <text x="297" y="230" text-anchor="middle" direction="${direction}" font-family="IBM Plex Sans Arabic" font-size="42" font-weight="700" fill="#f4f7f2">${heading}</text>
  <text x="297" y="300" text-anchor="middle" direction="${direction}" font-family="IBM Plex Sans Arabic" font-size="18" fill="#d5ddd4">${line1}</text>
  <text x="297" y="350" text-anchor="middle" direction="${direction}" font-family="IBM Plex Sans Arabic" font-size="28" font-weight="700" fill="#f4f7f2">${xml(certificate.studentName)}</text>
  <text x="297" y="400" text-anchor="middle" direction="${direction}" font-family="IBM Plex Sans Arabic" font-size="18" fill="#d5ddd4">${line2}</text>
  <text x="297" y="450" text-anchor="middle" direction="${direction}" font-family="IBM Plex Sans Arabic" font-size="26" font-weight="700" fill="#f4f7f2">${xml(certificate.courseTitle)}</text>
  <text x="297" y="500" text-anchor="middle" direction="${direction}" font-family="IBM Plex Sans Arabic" font-size="18" fill="#d5ddd4">${line3}</text>
  ${project ? `<text x="297" y="536" text-anchor="middle" direction="${direction}" font-family="IBM Plex Sans Arabic" font-size="16" font-weight="700" fill="#f4f7f2">${projectLabel}</text>
  <text x="297" y="560" text-anchor="middle" font-family="IBM Plex Sans Arabic" font-size="12" fill="#c6ef4a">${xml(project)}</text>` : ""}
  <text x="297" y="592" text-anchor="middle" direction="${direction}" font-family="IBM Plex Sans Arabic" font-size="16" fill="#d5ddd4">${xml(issued)}</text>
  <text x="297" y="640" text-anchor="middle" direction="${direction}" font-family="IBM Plex Sans Arabic" font-size="16" font-weight="700" fill="#f4f7f2">${number}</text>
  <text x="297" y="674" text-anchor="middle" font-family="IBM Plex Sans Arabic" font-size="22" font-weight="700" fill="#c6ef4a">${xml(certificate.code)}</text>
  <text x="297" y="710" text-anchor="middle" font-family="IBM Plex Sans Arabic" font-size="12" fill="#d5ddd4">${xml(verify)}</text>
  <text x="297" y="770" text-anchor="middle" direction="${direction}" font-family="IBM Plex Sans Arabic" font-size="16" fill="#f4f7f2">${signer}</text>
</svg>`;
}

export async function certificatePdf(certificate: IssuedCertificate, locale: Locale = "ar"): Promise<Uint8Array> {
  const fonts = path.join(process.cwd(), "assets", "fonts");
  const regular = path.join(fonts, "IBMPlexSansArabic-Regular.ttf");
  const bold = path.join(fonts, "IBMPlexSansArabic-Bold.ttf");
  const resvg = new Resvg(certificateSvg(certificate, locale), {
    fitTo: { mode: "width", value: 1190 },
    font: {
      fontFiles: [regular, bold],
      loadSystemFonts: false,
      defaultFontFamily: "IBM Plex Sans Arabic",
    },
  });
  const png = resvg.render().asPng();
  const pdf = await PDFDocument.create();
  pdf.setTitle(locale === "en" ? `Certificate of completion ${certificate.code}` : `شهادة إتمام ${certificate.code}`);
  pdf.setAuthor(locale === "en" ? "Remon Academy" : "أكاديمية ريمون");
  pdf.setSubject(certificate.code);
  pdf.setKeywords([certificate.code]);
  const page = pdf.addPage([595.28, 841.89]);
  const image = await pdf.embedPng(png);
  page.drawImage(image, { x: 0, y: 0, width: 595.28, height: 841.89 });
  return pdf.save();
}
