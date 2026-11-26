import type { Locale } from "@/i18n/locale";

export type Messages = {
  langLabel: string;
  langSwitch: string;
  nav: { goals: string; diplomas: string; courses: string; kids: string; account: string; coursesCta: string };
  hero: {
    eyebrow: string;
    kicker: string;
    line1: string;
    line2: string;
    body: string;
    pills: [string, string, string, string];
    path: string;
    courses: string;
    founderRole: string;
  };
  stats: { years: string; projects: string; tracks: string; modes: string };
  paths: { eyebrow: string; title: string; see: string; kids: string };
  bundles: { eyebrow: string; title: string; save: string; book: string; currency: string };
  catalog: { tracksEyebrow: string; tracksTitle: string; tracksBody: string; coursesEyebrow: string; coursesTitle: string; shown: string; hours: string; price: string; pay: string };
  how: { eyebrow: string; title: string };
  steps: { title: string; text: string }[];
  team: { eyebrow: string; title: string; body: string; proof: string };
  faq: { eyebrow: string; title: string; body: string; items: { q: string; a: string }[] };
  final: { title: string; body: string; cta: string };
  footer: { blurb: string; tracks: string; allCourses: string; links: string; goals: string; diplomas: string; kids: string; verify: string; how: string; team: string; faq: string; portfolio: string; about: string; terms: string; privacy: string; refund: string };
  course: { outcomes: string; syllabus: string; who: string; syllabusOpen: string; sessions: string; seeSyllabus: string; subscribe: string; price: string; openSyllabus: string; book: string; related: string };
  player: string;
  account: { next: string; join: string; syllabus: string; preview: string };
};

const ar: Messages = {
  langLabel: "اللغة",
  langSwitch: "EN",
  nav: { goals: "طريق الشغل", diplomas: "الدبلومات", courses: "الكورسات", kids: "أطفال", account: "حسابي", coursesCta: "شوف الكورسات" },
  hero: {
    eyebrow: "أونلاين على Google Meet أو في القاعة",
    kicker: "كورسات برمجة وتصميم وتسويق وذكاء اصطناعي وIT",
    line1: "اتعلّم مهارة",
    line2: "تشتغل بيها.",
    body: "الحضور أونلاين على Google Meet أو في القاعة، والفيديو المسجّل يتفتح في حسابك لما يتترفع. كل مسار ليه مدرّبه.",
    pills: ["أونلاين على Meet", "أو في القاعة", "لو مش عاجبك مفيش التزام", "شهادة إتمام"],
    path: "اختار مسارك",
    courses: "شوف الكورسات",
    founderRole: "مؤسس الأكاديمية · مسار البرمجة",
  },
  stats: { years: "سنين خبرة في السوق", projects: "مشروع اتسلّم لعملاء", tracks: "مسارات تعلّم", modes: "أونلاين أو في القاعة" },
  paths: { eyebrow: "طريق الشغل", title: "اختار وضعك، مش كل الكورسات", see: "شوف الطريق", kids: "كورسات الأطفال" },
  bundles: { eyebrow: "دبلومات", title: "باقة كورسات، بخصم واضح", save: "توفر", book: "احجز الدبلومة على واتساب", currency: "ج.م" },
  catalog: {
    tracksEyebrow: "المسارات",
    tracksTitle: "سبع مسارات، وكل واحد ليه مدرّبه",
    tracksBody: "اضغط على المسار اللي يشدّك. تحليل البيانات غير علم البيانات، وكل مسار غير التاني.",
    coursesEyebrow: "الكورسات",
    coursesTitle: "أونلاين أو في القاعة",
    shown: "ظاهر 8 من مسارات مختلفة. الباقي بزرار «اعرض الباقي»، ومفيش كورس اتشال.",
    hours: "ساعة",
    price: "السعر",
    pay: "إنستا باي",
  },
  how: { eyebrow: "إزاي بتشتغل", title: "من المنهج لحد الشهادة في 4 خطوات" },
  steps: [
    { title: "اختار مسارك", text: "برمجة، تصميم، تسويق، ذكاء اصطناعي أو بيانات. مش عارف تبدأ منين؟ كل كورس ليه صفحة بتقولك مناسب لمين." },
    { title: "شوف المنهج", text: "المنهج ظاهر قبل الدفع. الحصة أونلاين على Google Meet أو في القاعة، والفيديو المسجّل يتضاف لما يتسجل." },
    { title: "ادفع وادخل الكورس", text: "بعد الدفع تختار أونلاين على Google Meet أو حضور القاعة، والكورس يتفتح في حسابك." },
    { title: "خد شهادتك", text: "كمّل الدروس واعمل مشروعك، واستلم شهادة PDF برقم تحقق يتراجع من بره." },
  ],
  team: {
    eyebrow: "المدرّبون",
    title: "كل مسار ليه مدرّبه",
    body: "ريمون بيدّي البرمجة. التصميم والتسويق والذكاء الاصطناعي وتحليل البيانات وعلم البيانات وIT والأطفال ليهم مدرّبين تانيين.",
    proof: "من شغل ريمون اللي مسار البرمجة مبني عليه",
  },
  faq: {
    eyebrow: "الأسئلة الشائعة",
    title: "اللي بيسألوه قبل ما يبدأوا",
    body: "لو سؤالك مش هنا، هتلاقي إجابته في صفحة الكورس نفسه.",
    items: [
      { q: "الفيديوهات متسجلة؟", a: "لسه. المنهج ظاهر دلوقتي، والحصة أونلاين على Google Meet أو في القاعة. لما الفيديو يتسجل هيظهر في حسابك." },
      { q: "أتعلم أونلاين ولا في القاعة؟", a: "وقت التسجيل بتختار أونلاين، فتلاقي حصص Google Meet في حسابك، أو حضوري لو الكورس مكتوب عليه قاعة. المعاد اللي يعدّي بيختفي، والجاي يظهر لوحده." },
      { q: "لو أنا مبتدئ تمامًا أقدر أبدأ؟", a: "أيوه. كورسات التأسيس مش طالبة خلفية. الكورس المتقدم مكتوب عليه المستوى المطلوب." },
      { q: "هلاقي الدروس بعد ما أخلص؟", a: "المنهج يفضل في حسابك. لما الفيديو يتسجل هتقدر ترجعله." },
      { q: "هاخد شهادة؟", a: "أيوه. بعد ما تكمّل الدروس وتسلّم المشروع، الشهادة بتنزل PDF وفيها رقم تحقق." },
      { q: "الدفع بيتم إزاي؟", a: "إنستا باي على 01270146047، أو فودافون كاش على 01065344806. بعد مراجعة التحويل الكورس يتفتح في حسابك." },
    ],
  },
  final: { title: "احضر أونلاين أو في القاعة.", body: "المنهج ظاهر قبل الدفع. الحصة على Google Meet أو في القاعة، والفيديو المسجّل يتضاف لما يتسجل.", cta: "شوف الكورسات" },
  footer: {
    blurb: "كورسات برمجة وتصميم وتسويق وذكاء اصطناعي وبيانات، أونلاين على Google Meet أو في القاعة.",
    tracks: "المسارات",
    allCourses: "كل الكورسات",
    links: "روابط",
    goals: "طريق الشغل",
    diplomas: "الدبلومات",
    kids: "أطفال",
    verify: "تحقق من شهادة",
    how: "إزاي بتشتغل",
    team: "المدرّبون",
    faq: "الأسئلة الشائعة",
    portfolio: "موقع ريمون رومانى",
    about: "من نحن",
    terms: "شروط الاستخدام",
    privacy: "الخصوصية",
    refund: "الاسترجاع",
  },
  course: {
    outcomes: "هتطلع منه بإيه",
    syllabus: "محتوى الكورس",
    who: "مناسب لمين",
    syllabusOpen: "المنهج مفتوح",
    sessions: "الحصة أونلاين أو في القاعة",
    seeSyllabus: "شوف المنهج",
    subscribe: "اشترك في الكورس",
    price: "السعر",
    openSyllabus: "افتح المنهج",
    book: "احجز على واتساب",
    related: "كورسات تانية",
  },
  player: "الفيديو المسجّل لسه مش متترفع. الحصة دلوقتي أونلاين على Google Meet أو في القاعة، ولما يتسجل الفيديو هيظهر هنا.",
  account: { next: "الحصة الجاية", join: "ادخل الحصة", syllabus: "كمّل المنهج", preview: "شوف المنهج" },
};

const en: Messages = {
  langLabel: "Language",
  langSwitch: "عربي",
  nav: { goals: "Career paths", diplomas: "Diplomas", courses: "Courses", kids: "Kids", account: "Account", coursesCta: "See courses" },
  hero: {
    eyebrow: "Online on Google Meet, or in the hall",
    kicker: "Programming, design, marketing, AI, and IT courses",
    line1: "Learn a skill",
    line2: "you can work with.",
    body: "Classes are on Google Meet or in the hall. A recording appears in your account after it is uploaded. Each track has its own instructor.",
    pills: ["Online on Meet", "Or in the hall", "No commitment before you decide", "Completion certificate"],
    path: "Choose a path",
    courses: "See courses",
    founderRole: "Founder · programming track",
  },
  stats: { years: "Years in the market", projects: "Client projects delivered", tracks: "Learning tracks", modes: "Online or in the hall" },
  paths: { eyebrow: "Career paths", title: "Pick where you are, not every course", see: "See the path", kids: "Kids courses" },
  bundles: { eyebrow: "Diplomas", title: "A course bundle, with a clear discount", save: "Save", book: "Book the diploma on WhatsApp", currency: "EGP" },
  catalog: {
    tracksEyebrow: "Tracks",
    tracksTitle: "Seven tracks, each with its own instructor",
    tracksBody: "Open a track to filter its courses. Data analysis is not data science, and each track stands on its own.",
    coursesEyebrow: "Courses",
    coursesTitle: "Online or in the hall",
    shown: "Eight courses from different tracks are open. The rest are behind “show the rest”. Nothing is removed.",
    hours: "hours",
    price: "Price",
    pay: "InstaPay",
  },
  how: { eyebrow: "How it works", title: "From the syllabus to the certificate in 4 steps" },
  steps: [
    { title: "Choose a path", text: "Programming, design, marketing, AI, or data. Each course page says who it is for." },
    { title: "Read the syllabus", text: "The syllabus is visible before you pay. Class is on Google Meet or in the hall. A recording is added when it exists." },
    { title: "Pay and join", text: "After payment you choose Google Meet or the hall, and the course opens in your account." },
    { title: "Get your certificate", text: "Finish the lessons, submit the project, and download a PDF with a public verification number." },
  ],
  team: {
    eyebrow: "Instructors",
    title: "Each track has its own instructor",
    body: "Remon teaches programming. Design, marketing, AI, data analysis, data science, IT, and the kids courses have other instructors.",
    proof: "Remon’s client work, which the programming track is built on",
  },
  faq: {
    eyebrow: "FAQ",
    title: "What people ask before they start",
    body: "If your question is not here, the course page answers it.",
    items: [
      { q: "Are the lessons recorded?", a: "Not yet. The syllabus is visible now, and class is on Google Meet or in the hall. A recording shows in your account when it is uploaded." },
      { q: "Online or in the hall?", a: "At checkout you choose online and get Google Meet sessions in your account, or the hall when the course offers it. A time that has passed disappears, and the next ones stay." },
      { q: "Can a complete beginner start?", a: "Yes. Foundation courses do not require a background. An advanced course says what it expects." },
      { q: "Do I keep the lessons?", a: "The syllabus stays in your account. A recording stays there after it is uploaded." },
      { q: "Is there a certificate?", a: "Yes. After the lessons and the project, you get a PDF with a verification number." },
      { q: "How do I pay?", a: "InstaPay to 01270146047, or Vodafone Cash to 01065344806. The course opens after the transfer is checked." },
    ],
  },
  final: {
    title: "Join online or in the hall.",
    body: "The syllabus is visible before you pay. Class is on Google Meet or in the hall, and a recording is added when it exists.",
    cta: "See courses",
  },
  footer: {
    blurb: "Programming, design, marketing, AI, and data courses, online on Google Meet or in the hall.",
    tracks: "Tracks",
    allCourses: "All courses",
    links: "Links",
    goals: "Career paths",
    diplomas: "Diplomas",
    kids: "Kids",
    verify: "Verify a certificate",
    how: "How it works",
    team: "Instructors",
    faq: "FAQ",
    portfolio: "Remon Romany’s site",
    about: "About",
    terms: "Terms",
    privacy: "Privacy",
    refund: "Refunds",
  },
  course: {
    outcomes: "What you leave with",
    syllabus: "Syllabus",
    who: "Who it is for",
    syllabusOpen: "Syllabus is open",
    sessions: "Class is online or in the hall",
    seeSyllabus: "See the syllabus",
    subscribe: "Join the course",
    price: "Price",
    openSyllabus: "Open the syllabus",
    book: "Book on WhatsApp",
    related: "Other courses",
  },
  player: "The recording is not uploaded yet. Class is on Google Meet or in the hall, and the video appears here when it is added.",
  account: { next: "Next class", join: "Join the class", syllabus: "Continue the syllabus", preview: "See the syllabus" },
};

export const messages: Record<Locale, Messages> = { ar, en };
