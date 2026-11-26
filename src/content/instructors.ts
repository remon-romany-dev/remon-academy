import type { TrackId } from "@/content/site";
import type { Locale } from "@/i18n/locale";

export type Instructor = {
  id: string;
  name: { ar: string; en: string };
  role: { ar: string; en: string };
  bio: { ar: string; en: string };
  photo: string;
  tracks: TrackId[];
  kids?: boolean;
};

export const instructors: Instructor[] = [
  {
    id: "remon",
    name: { ar: "ريمون رومانى", en: "Remon Romany" },
    role: { ar: "مؤسس الأكاديمية · برمجة الويب", en: "Founder · web development" },
    bio: {
      ar: "مطوّر ومصمم ويب، وشغله مع الماركات والمتاجر من أكتر من 7 سنين. بيدّي مسار البرمجة.",
      en: "Web developer and designer, building for brands and shops for 7+ years. He teaches the programming track.",
    },
    photo: "/img/remon.webp",
    tracks: ["programming"],
  },
  {
    id: "nour",
    name: { ar: "نور السيد", en: "Nour El-Sayed" },
    role: { ar: "تصميم الواجهات والجرافيك", en: "Interface and graphic design" },
    bio: {
      ar: "بتدرّس مسار التصميم: واجهات، جرافيك، وأدوات أدوبي. ريمون مش مدرّب المسار ده.",
      en: "Teaches the design track: interfaces, graphics, and Adobe tools. Remon does not teach this track.",
    },
    photo: "/img/team/nour.jpg",
    tracks: ["design"],
  },
  {
    id: "karim",
    name: { ar: "كريم حسن", en: "Karim Hassan" },
    role: { ar: "تسويق ومحتوى وإعلانات", en: "Marketing, content, and ads" },
    bio: {
      ar: "بيدّي مسار التسويق: سوشيال، محتوى، إعلانات، وSEO.",
      en: "Teaches the marketing track: social, content, ads, and SEO.",
    },
    photo: "/img/team/karim.jpg",
    tracks: ["marketing"],
  },
  {
    id: "mariam",
    name: { ar: "مريم نبيل", en: "Mariam Nabil" },
    role: { ar: "ذكاء اصطناعي تطبيقي", en: "Applied artificial intelligence" },
    bio: {
      ar: "بتدرّس أدوات الذكاء الاصطناعي والأتمتة، ومسارها منفصل عن تحليل البيانات.",
      en: "Teaches AI tools and automation. This track is separate from data analysis.",
    },
    photo: "/img/team/mariam.jpg",
    tracks: ["ai"],
  },
  {
    id: "farida",
    name: { ar: "فريدة عادل", en: "Farida Adel" },
    role: { ar: "تحليل البيانات", en: "Data analysis" },
    bio: {
      ar: "بتدرّس إكسل وSQL وPower BI. تحليل البيانات مش علم البيانات.",
      en: "Teaches Excel, SQL, and Power BI. Data analysis is not data science.",
    },
    photo: "/img/team/farida.jpg",
    tracks: ["data-analysis"],
  },
  {
    id: "omar",
    name: { ar: "عمر فؤاد", en: "Omar Fouad" },
    role: { ar: "علم البيانات", en: "Data science" },
    bio: {
      ar: "بيدّي إحصاء وPython والنماذج. علم البيانات مسار لوحده، غير التحليل وغير الذكاء الاصطناعي.",
      en: "Teaches statistics, Python, and models. Data science is its own track, not analysis and not AI.",
    },
    photo: "/img/team/omar.jpg",
    tracks: ["data-science"],
  },
  {
    id: "youssef",
    name: { ar: "يوسف محمود", en: "Youssef Mahmoud" },
    role: { ar: "IT وشبكات ودعم فني", en: "IT, networks, and support" },
    bio: {
      ar: "بيدّي الحاسب والدعم والشبكات من الأساس لحد CCNA.",
      en: "Teaches computers, support, and networks from the basics through CCNA.",
    },
    photo: "/img/team/youssef.jpg",
    tracks: ["it"],
  },
  {
    id: "hana",
    name: { ar: "هنا طارق", en: "Hana Tarek" },
    role: { ar: "كورسات الأطفال", en: "Courses for kids" },
    bio: {
      ar: "بتدرّس كورسات الأطفال مع ولي الأمر، ومش ضمن مسارات الشغل.",
      en: "Teaches the kids courses with a parent. These are not job tracks.",
    },
    photo: "/img/team/hana.jpg",
    tracks: [],
    kids: true,
  },
];

const kidsSlugs = new Set(["programming-kids", "graphics-kids", "ai-for-kids"]);

export function instructorFor(slug: string, track: TrackId): Instructor {
  if (kidsSlugs.has(slug)) {
    const kids = instructors.find((person) => person.kids);
    if (kids) {
      return kids;
    }
  }
  return instructors.find((person) => person.tracks.includes(track)) ?? instructors[0];
}

export function instructorName(person: Instructor, locale: Locale): string {
  return person.name[locale];
}
