import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { CONTACT } from "@/content/contact";
import { getLocale } from "@/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  const english = (await getLocale()) === "en";
  return {
    title: english ? "Refund policy" : "سياسة الاسترجاع",
    description: english ? "When a Remon Academy course fee can be refunded." : "شروط استرجاع قيمة الاشتراك في كورسات أكاديمية ريمون.",
    alternates: { canonical: "/refund" },
  };
}

export default async function RefundPage() {
  const english = (await getLocale()) === "en";
  if (english) {
    return (
      <LegalPage
        eyebrow="Legal"
        title="Refund policy"
        intro="So you can decide calmly: the syllabus is visible before you pay, and class is online or in the hall. If you join and the course does not fit, there is a refund under these conditions."
        updated="14 November 2026"
        sections={[
          {
            heading: "Who can request a refund",
            list: ["The request is made within 7 days of joining.", "You have not seen more than 20% of the course lessons."],
          },
          {
            heading: "How to request it",
            list: [
              `Send a message on WhatsApp ${CONTACT.phoneDisplay} or to ${CONTACT.email} with your name and the course name.`,
              "We review the request within 3 business days and reply.",
              "If the request is accepted, the amount returns by the same payment method.",
            ],
          },
          {
            heading: "What is not refunded",
            list: ["After the 7 days have passed.", "If the allowed viewing percentage is passed.", "If the terms of use were broken, such as sharing the account."],
          },
        ]}
      />
    );
  }
  return (
    <LegalPage
      eyebrow="قانوني"
      title="سياسة الاسترجاع"
      intro="عشان تقرر وانت مطمّن: المنهج ظاهر قبل ما تدفع، والحصة أونلاين أو في القاعة. لو اشتركت وماناسبكش الكورس فيه فرصة استرجاع بالشروط دي."
      updated="14 نوفمبر 2026"
      sections={[
        {
          heading: "مين يقدر يسترجع",
          list: ["طلب الاسترجاع يتقدّم خلال 7 أيام من تاريخ الاشتراك.", "ومتكونش شفت أكتر من 20% من دروس الكورس."],
        },
        {
          heading: "إزاي تطلب الاسترجاع",
          list: [
            `ابعت رسالة على واتساب ${CONTACT.phoneDisplay} أو على ${CONTACT.email} فيها اسمك واسم الكورس.`,
            "هنراجع الطلب خلال 3 أيام عمل ونرد عليك.",
            "لو الطلب مقبول، هترجع لك القيمة بنفس طريقة الدفع.",
          ],
        },
        {
          heading: "حالات مش بتتسترجع",
          list: ["بعد انقضاء مدة الـ 7 أيام.", "لو تم تجاوز نسبة المشاهدة المسموحة.", "لو اتخالفت شروط الاستخدام (زي مشاركة الحساب)."],
        },
      ]}
    />
  );
}
