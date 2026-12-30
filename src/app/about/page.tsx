import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { CONTACT, PAYMENT } from "@/content/contact";
import { getLocale } from "@/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  const english = (await getLocale()) === "en";
  return {
    title: english ? "About" : "من نحن",
    description: english
      ? "Remon Academy is a course center for programming, design, marketing, AI, and data, online or in the hall. Remon Romany is the founder and the programming instructor."
      : "أكاديمية ريمون مركز كورسات أونلاين وحضوري في البرمجة والتصميم والتسويق والذكاء الاصطناعي والبيانات. ريمون رومانى هو المؤسس ومدرّب مسار البرمجة.",
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage() {
  const english = (await getLocale()) === "en";
  if (english) {
    return (
      <LegalPage
        eyebrow="About"
        title="Remon Academy"
        intro="A course center that teaches a skill you can work with, online or in the hall, with an instructor who works in the market."
        updated="14 November 2026"
        sections={[
          {
            heading: "Who is behind the academy",
            paragraphs: [
              "I am Remon Romany, a web developer and designer, and the founder of the academy. I have worked for more than 7 years and delivered more than 30 projects for fashion brands, technology companies, and stores.",
              "The work is not code alone: interface, website, and how a brand shows up. The programming, design, marketing, and applied AI tracks follow that. The IT, networks, and security programs follow the market syllabus.",
            ],
          },
          {
            heading: "What we teach",
            list: [
              "Programming: foundations, languages, full stack, front end (React and Angular), back end, Flutter, React Native, iOS, Android, DevOps, Unreal, WordPress, QA, and programming for kids.",
              "Design: UI/UX, graphic design, Photoshop, Illustrator, InDesign, social design, motion, and drawing for kids.",
              "Marketing: a digital diploma, social, content, branding, email, ads and SEO, store marketing, and AI for marketing.",
              "Applied and generative AI, a machine-learning diploma, and short courses for developers, finance, HR, and kids.",
              "IT and networks: computer and ICDL, PC support, network foundations, CCNA, cybersecurity, embedded systems, and the Internet of Things.",
              "Data analysis: the diploma, Excel, Power BI, and SQL. Data science: a Python foundation for data, then the long diploma. The two paths are separate from each other and from AI.",
            ],
          },
          {
            heading: "How learning works",
            paragraphs: [
              "Remon teaches the programming track. Design, marketing, AI, data analysis, data science, IT, and the kids courses have other instructors. Class is online on Google Meet or in the hall, and a time that has passed disappears on its own.",
              `InstaPay: ${PAYMENT.instapayAddress} · Vodafone Cash: ${PAYMENT.vodafoneCashNumber}`,
            ],
          },
          {
            heading: "Contact",
            paragraphs: [`WhatsApp: ${CONTACT.phoneDisplay}  ·  Email: ${CONTACT.email}`],
          },
        ]}
      />
    );
  }
  return (
    <LegalPage
      eyebrow="من نحن"
      title="أكاديمية ريمون"
      intro="مركز كورسات بيعلّمك مهارة تشتغل بيها، أونلاين أو في القاعة، على إيد مدرّب شغّال في السوق."
      updated="14 نوفمبر 2026"
      sections={[
        {
          heading: "مين ورا الأكاديمية",
          paragraphs: [
            "أنا ريمون رومانى، مطوّر ومصمم ويب ومؤسس الأكاديمية. بشتغل من أكتر من 7 سنين، ونفّذت أكتر من 30 مشروع لماركات أزياء وشركات تقنية ومتاجر.",
            "الشغل مش كود بس: واجهة، موقع، وظهور للبراند. مسارات البرمجة والتصميم والتسويق والذكاء الاصطناعي التطبيقي ماشية على الأسلوب ده. مسارات IT والشبكات والأمن برامج الأكاديمية بنفس منهج السوق.",
          ],
        },
        {
          heading: "بنقدّم إيه",
          list: [
            "برمجة: أساسيات، لغات، فول ستاك، فرونت (React وAngular)، باكند، Flutter، React Native، iOS، أندرويد، DevOps، Unreal، ووردبريس، QA، وبرمجة أطفال.",
            "تصميم: UI/UX، جرافيك، فوتوشوب، إليستريتور، InDesign، سوشيال، موشن، ورسم للأطفال.",
            "تسويق: دبلومة رقمية، سوشيال، محتوى، علامة تجارية، إيميل، إعلانات وSEO، تسويق المتاجر، وذكاء اصطناعي للتسويق.",
            "ذكاء اصطناعي تطبيقي وتوليدي، ودبلومة تعلّم الآلة، وكورسات قصيرة للمطورين والمالية والموارد البشرية والأطفال.",
            "IT وشبكات: حاسب وICDL، صيانة أجهزة، أساسيات الشبكات، CCNA، أمن سيبراني، أنظمة مدمجة، وإنترنت الأشياء.",
            "تحليل البيانات: الدبلومة، وإكسل، وPower BI، وSQL. علم البيانات: تأسيس Python للبيانات، ثم الدبلومة الطويلة. المساران منفصلان عن بعض وعن الذكاء الاصطناعي.",
          ],
        },
        {
          heading: "طريقة التعلم",
          paragraphs: [
            "ريمون بيدّي مسار البرمجة. التصميم والتسويق والذكاء الاصطناعي وتحليل البيانات وعلم البيانات وIT والأطفال ليهم مدرّبين تانيين. الحصة أونلاين على Google Meet أو في القاعة، والمعاد اللي يعدّي بيختفي لوحده.",
            `إنستا باي: ${PAYMENT.instapayAddress} · فودافون كاش: ${PAYMENT.vodafoneCashNumber}`,
          ],
        },
        {
          heading: "تواصل معانا",
          paragraphs: [`واتساب: ${CONTACT.phoneDisplay}  ·  الإيميل: ${CONTACT.email}`],
        },
      ]}
    />
  );
}
