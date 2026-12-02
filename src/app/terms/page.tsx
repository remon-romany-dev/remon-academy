import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { CONTACT } from "@/content/contact";
import { getLocale } from "@/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  const english = (await getLocale()) === "en";
  return {
    title: english ? "Terms of use" : "شروط الاستخدام",
    description: english ? "Terms for using the Remon Academy site and joining a course." : "شروط استخدام موقع أكاديمية ريمون والاشتراك في الكورسات.",
    alternates: { canonical: "/terms" },
  };
}

export default async function TermsPage() {
  const english = (await getLocale()) === "en";
  if (english) {
    return (
      <LegalPage
        eyebrow="Legal"
        title="Terms of use"
        intro="By using the site or joining a course, you agree to the following terms."
        updated="2 December 2026"
        sections={[
          {
            heading: "The account",
            list: ["You are responsible for your account details and for activity done through it.", "The account is personal. It cannot be shared or sold.", "Registration details have to be accurate."],
          },
          {
            heading: "Joining and payment",
            paragraphs: [
              "Prices are shown in Egyptian pounds and can change before you join. After payment is confirmed, the course opens. A course from 4,000 EGP can be paid in two installments, and it opens after the first.",
              "Payment is currently a manual transfer (InstaPay or Vodafone Cash). You then send the receipt on WhatsApp, and access opens after it is checked.",
            ],
          },
          {
            heading: "After the course",
            list: [
              "Anyone who finishes can use the written steps for putting the project on a CV.",
              "In each adult course, Remon confirms up to 5 review seats. A seat is for someone who finished the lessons, submitted the project, paid in full, and attended.",
              "The review is one call of about 45 minutes within two weeks of the seat being confirmed. It covers the CV, the portfolio, and where to apply.",
              "Hiring stays the employer's decision. Kids courses are outside this review.",
            ],
          },
          {
            heading: "Content and intellectual property",
            list: [
              "Lessons and course materials belong to Remon Academy.",
              "Joining gives you the right to watch and learn for yourself only.",
              "Recording, publishing, selling, or sharing the lessons with someone who has not joined is not allowed.",
            ],
          },
          {
            heading: "Conduct",
            paragraphs: ["We expect respect for the instructor and the other students. We can stop an account that breaks the terms or misuses the platform."],
          },
          {
            heading: "Limits of responsibility",
            paragraphs: ["We present the content at the quality we can. We do not guarantee a specific result, such as a job or a stated income. The result depends on your effort and practice."],
          },
          {
            heading: "Changes to the terms",
            paragraphs: ["We may update the terms from time to time. The latest copy stays here, with the update date."],
          },
          {
            heading: "Contact",
            paragraphs: [`For any question: ${CONTACT.email} or WhatsApp ${CONTACT.phoneDisplay}.`],
          },
        ]}
      />
    );
  }
  return (
    <LegalPage
      eyebrow="قانوني"
      title="شروط الاستخدام"
      intro="باستخدامك للموقع أو اشتراكك في أي كورس، فأنت موافق على الشروط التالية. اقراها بتمهّل."
      updated="2 ديسمبر 2026"
      sections={[
        {
          heading: "الحساب",
          list: ["أنت مسؤول عن بيانات حسابك وعن كل نشاط بيتم من خلاله.", "الحساب شخصي، ومينفعش تشاركه أو تبيعه.", "لازم تدخل بيانات صحيحة عند التسجيل."],
        },
        {
          heading: "الاشتراك والدفع",
          paragraphs: [
            "الأسعار المعروضة بالجنيه المصري، وممكن تتغيّر قبل اشتراكك. بعد تأكيد الدفع بيتفتح لك الكورس. الكورس من 4000 جنيه ينفع على قسطين، والكورس يتفتح بعد القسط الأول.",
            "الدفع حاليًا بتحويل يدوي (إنستا باي أو فودافون كاش) وبعدها بتبعت إيصال التحويل على واتساب، والتفعيل بيتم بعد المراجعة.",
          ],
        },
          {
            heading: "بعد الكورس",
            list: [
              "أي حد يخلّص يقدر يستخدم خطوات كتابة المشروع على الـ CV.",
              "في كل كورس للكبار، ريمون بيأكد لحد 5 مقاعد مراجعة. المقعد لمن خلّص الدروس، وسلّم المشروع، ودفع المبلغ كامل، وحضر.",
              "المراجعة مكالمة واحدة حوالي 45 دقيقة خلال أسبوعين من تأكيد المقعد. فيها الـ CV والبورتفوليو وفين التقديم.",
              "التعيين يفضل قرار الشركة. كورسات الأطفال مش داخلة في المراجعة دي.",
            ],
          },
          {
            heading: "المحتوى والملكية الفكرية",
          list: ["كل دروس ومواد الكورسات ملك أكاديمية ريمون.", "الاشتراك بيدّيك حق المشاهدة والتعلم الشخصي فقط.", "ممنوع تسجيل الدروس أو نشرها أو بيعها أو مشاركتها مع حد غير مشترك."],
        },
        {
          heading: "السلوك",
          paragraphs: ["نتوقع منك احترام المدرّب والطلاب الآخرين. من حقنا نوقف أي حساب بيخالف الشروط أو بيسيء استخدام المنصة."],
        },
        {
          heading: "حدود المسؤولية",
          paragraphs: ["بنقدّم المحتوى بأعلى جودة نقدر عليها، لكن مبنضمنش نتيجة معيّنة زي الحصول على وظيفة أو دخل محدد. النتيجة بتعتمد على جهدك وتطبيقك."],
        },
        {
          heading: "تعديل الشروط",
          paragraphs: ["ممكن نحدّث الشروط من وقت للتاني، وهتلاقي دايمًا آخر نسخة هنا مع تاريخ التحديث."],
        },
        {
          heading: "التواصل",
          paragraphs: [`لأي استفسار: ${CONTACT.email} أو واتساب ${CONTACT.phoneDisplay}.`],
        },
      ]}
    />
  );
}
