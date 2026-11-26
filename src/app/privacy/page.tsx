import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { CONTACT } from "@/content/contact";
import { getLocale } from "@/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  const english = (await getLocale()) === "en";
  return {
    title: english ? "Privacy policy" : "سياسة الخصوصية",
    description: english ? "How Remon Academy collects, uses, and protects your data." : "إزاي أكاديمية ريمون بتجمع بياناتك وبتستخدمها وبتحميها.",
    alternates: { canonical: "/privacy" },
  };
}

export default async function PrivacyPage() {
  const english = (await getLocale()) === "en";
  if (english) {
    return (
      <LegalPage
        eyebrow="Legal"
        title="Privacy policy"
        intro="Your privacy matters. This page says what data we collect, why, and how we protect it."
        updated="14 November 2026"
        sections={[
          {
            heading: "Data we collect",
            list: [
              "Name, email, and WhatsApp number when you register or contact us.",
              "Joining and payment details, such as the transfer receipt you send.",
              "Your lesson progress, so the certificate can be issued.",
              "Simple technical data about the visit, to improve the site.",
            ],
          },
          {
            heading: "What we use it for",
            list: ["To open the course and follow your progress.", "To answer you and send updates about your enrollment.", "To improve the site and the content."],
          },
          {
            heading: "Sharing with others",
            paragraphs: ["We do not sell your data. We share only what is needed with the services that run the site, such as hosting and video hosting."],
          },
          {
            heading: "Cookies",
            paragraphs: ["We use cookies that the account and login need, and we may use simple analytics to understand how the site is used."],
          },
          {
            heading: "Your rights",
            paragraphs: ["You can ask for a copy of your data, a correction, or deletion at any time, by contacting us."],
          },
          {
            heading: "Security",
            paragraphs: ["We protect your data with reasonable technical measures. No system is completely secure, so keep your password private."],
          },
          {
            heading: "Contact",
            paragraphs: [`For a privacy question: ${CONTACT.email}.`],
          },
        ]}
      />
    );
  }
  return (
    <LegalPage
      eyebrow="قانوني"
      title="سياسة الخصوصية"
      intro="خصوصيتك تهمنا. هنا بنقولك إيه البيانات اللي بنجمعها، وليه، وإزاي بنحميها."
      updated="14 نوفمبر 2026"
      sections={[
        {
          heading: "البيانات اللي بنجمعها",
          list: [
            "الاسم والإيميل ورقم الواتساب عند التسجيل أو التواصل.",
            "بيانات الاشتراك والدفع (زي إيصال التحويل اللي بتبعته).",
            "تقدّمك في الدروس لحساب الشهادة.",
            "بيانات تقنية بسيطة عن الزيارة لتحسين الموقع.",
          ],
        },
        {
          heading: "بنستخدمها في إيه",
          list: ["نفتح لك الكورس ونتابع تقدّمك.", "نرد على استفساراتك ونبعت لك تحديثات تخص اشتراكك.", "نحسّن الموقع والمحتوى."],
        },
        {
          heading: "المشاركة مع أطراف تانية",
          paragraphs: ["مبنبيعش بياناتك لأي جهة. بنشاركها بالقدر اللازم فقط مع مزوّدي الخدمة اللي بنشغّل بيهم الموقع، زي الاستضافة واستضافة الفيديو وبوابة الدفع."],
        },
        {
          heading: "ملفات الكوكيز",
          paragraphs: ["بنستخدم كوكيز ضرورية لتشغيل الحساب وتسجيل الدخول، وممكن نستخدم أدوات تحليل بسيطة لفهم استخدام الموقع."],
        },
        {
          heading: "حقوقك",
          paragraphs: ["من حقك تطلب نسخة من بياناتك أو تعديلها أو حذفها في أي وقت، عن طريق التواصل معانا."],
        },
        {
          heading: "الأمان",
          paragraphs: ["بنحمي بياناتك بإجراءات تقنية معقولة، لكن مفيش نظام آمن 100%، فاحرص على سرية كلمة المرور."],
        },
        {
          heading: "التواصل",
          paragraphs: [`لأي استفسار عن الخصوصية: ${CONTACT.email}.`],
        },
      ]}
    />
  );
}
