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
  stats: { years: string; projects: string; tracks: string; courses: string };
  paths: { eyebrow: string; title: string; see: string; kids: string; startFrom: string; chooseField: string };
  bundles: { eyebrow: string; title: string; save: string; book: string; currency: string };
  catalog: {
    tracksEyebrow: string;
    tracksTitle: string;
    tracksBody: string;
    coursesEyebrow: string;
    coursesTitle: string;
    listingTitle: string;
    listingNote: string;
    listingFiltered: string;
    seeAll: string;
    shownAllPreview: string;
    shownAllFull: string;
    shownTrackPreview: string;
    shownTrackFull: string;
    hours: string;
    price: string;
    pay: string;
  };
  how: { eyebrow: string; title: string };
  steps: { title: string; text: string }[];
  team: { eyebrow: string; title: string; body: string; proof: string };
  faq: { eyebrow: string; title: string; body: string; items: { q: string; a: string }[] };
  final: { title: string; body: string; cta: string };
  footer: { blurb: string; tracks: string; allCourses: string; links: string; goals: string; diplomas: string; kids: string; verify: string; how: string; team: string; faq: string; portfolio: string; about: string; terms: string; privacy: string; refund: string; after: string };
  career: {
    cardTitle: string;
    cardLines: [string, string, string];
    cardLink: string;
    eyebrow: string;
    title: string;
    intro: string;
    everyoneTitle: string;
    everyone: string[];
    seatsTitle: string;
    seats: string[];
    knowTitle: string;
    know: string[];
    pool: string;
    granted: string;
    hint: string;
    bookCall: string;
    whatsapp: string;
    diploma: string;
  };
  course: {
    outcomes: string;
    syllabus: string;
    who: string;
    syllabusOpen: string;
    sessions: string;
    seeSyllabus: string;
    subscribe: string;
    price: string;
    openSyllabus: string;
    book: string;
    related: string;
    home: string;
    certificate: string;
    duration: string;
    method: string;
    vodafone: string;
    installment: string;
    installmentShort: string;
    tools: string;
    projects: string;
    roles: string;
    rolesNote: string;
    start: string;
    formats: string;
    formatsOnline: string;
    formatsHall: string;
    formatsSame: string;
    ready: string;
    readyLines: [string, string, string];
    courseFaq: string;
  };
  checkout: {
    back: string;
    title: string;
    intro: string;
    payNote: string;
    stepTransfer: string;
    transferTo: string;
    instapay: string;
    vodafone: string;
    stepRecord: string;
    attendance: string;
    online: string;
    hall: string;
    onlineOnly: string;
    paidInstapay: string;
    paidVodafone: string;
    reference: string;
    recorded: string;
    login: string;
    register: string;
    linkPayment: string;
    sendReceipt: string;
    stepLearn: string;
    afterPay: string;
    duration: string;
    method: string;
    total: string;
    priceNote: string;
    refund: string;
    receipt: string;
    plan: string;
    payFull: string;
    paySplit: string;
    splitNote: string;
    secondIntro: string;
    receiptPart: string;
    sendFirst: string;
  };
  contact: { eyebrow: string; title: string; body: string; whatsapp: string; email: string; linkedin: string; wa: string };
  reviews: { eyebrow: string; title: string; items: { quote: string; course: string }[] };
  learn: {
    locked: string;
    lockedBody: string;
    subscribe: string;
    join: string;
    done: string;
    markDone: string;
    login: string;
    progress: string;
    afterPay: string;
    finished: string;
    open: string;
    tail: string;
    paySecond: string;
  };
  auth: {
    account: string;
    loginTitle: string;
    loginBody: string;
    login: string;
    resetDone: string;
    forgot: string;
    noAccount: string;
    registerLink: string;
    registerTitle: string;
    registerBody: string;
    create: string;
    hasAccount: string;
    name: string;
    email: string;
    password: string;
    pending: string;
    forgotTitle: string;
    sent: string;
    sentMissing: string;
    whatsapp: string;
    expired: string;
    forgotHint: string;
    sendLink: string;
    backLogin: string;
  };
  stage: { badge: string; marketing: string; ai: string; certificate: string; afterProject: string; aria: string };
  verify: { eyebrow: string; title: string; body: string; code: string; submit: string; bad: string };
  missing: { title: string; body: string; home: string; courses: string };
  player: string;
  cohort: {
    running: string;
    started: string;
    nextClass: string;
    ends: string;
    nextBatch: string;
    seats: string;
    seatsFull: string;
    progress: string;
    nowModule: string;
    doneModule: string;
    liveTitle: string;
    liveBody: string;
    recording: string;
    mentorTitle: string;
    mentorBody: string;
    mentorAsk: string;
    mentorMessage: string;
    certificateTitle: string;
    certificateBody: string;
  };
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
    body: "الحضور أونلاين على Google Meet أو في القاعة مع الدفعة الشغالة، وكل حصة بتتسجل والتسجيل يتفتح في حسابك بعدها. كل مسار ليه مدرّبه.",
    pills: ["أونلاين على Meet", "أو في القاعة", "لو مش عاجبك مفيش التزام", "شهادة إتمام"],
    path: "اختار مسارك",
    courses: "شوف الكورسات",
    founderRole: "مؤسس الأكاديمية · مسار البرمجة",
  },
  stats: { years: "سنين خبرة في السوق", projects: "مشروع اتسلّم لعملاء", tracks: "مسارات تعلّم", courses: "كورس متاح" },
  paths: { eyebrow: "طريق الشغل", title: "اختار وضعك، مش كل الكورسات", see: "شوف الطريق", kids: "كورسات الأطفال", startFrom: "تبدأ من", chooseField: "اختار مجال" },
  bundles: { eyebrow: "دبلومات", title: "باقة كورسات، بخصم واضح", save: "توفر", book: "احجز الدبلومة على واتساب", currency: "ج.م" },
  catalog: {
    tracksEyebrow: "المسارات",
    tracksTitle: "سبع مسارات، وكل واحد ليه مدرّبه",
    tracksBody: "افتح المسار اللي يشدّك تشوف كورساته. تحليل البيانات غير علم البيانات، وكل مسار غير التاني.",
    coursesEyebrow: "الكورسات",
    coursesTitle: "أونلاين أو في القاعة",
    listingTitle: "كل الكورسات",
    listingNote: "كل الكورسات ظاهرة. اختار مسار لو عايز تصفّي القائمة.",
    listingFiltered: "دي كورسات المسار اللي اخترته. اختار الكل لو عايز تشوف القائمة كلها.",
    seeAll: "شوف كل الكورسات",
    shownAllPreview: "ظاهر 8 كورسات مختارة من مسارات مختلفة. القائمة الكاملة في صفحة الكورسات.",
    shownAllFull: "ظاهر كل الكورسات.",
    shownTrackPreview: "ظاهر أول كورسات المسار. الباقي بزرار «اعرض الباقي».",
    shownTrackFull: "ظاهر كل كورسات المسار المختار.",
    hours: "ساعة",
    price: "السعر",
    pay: "إنستا باي",
  },
  how: { eyebrow: "إزاي بتشتغل", title: "من المنهج لحد الشهادة في 4 خطوات" },
  steps: [
    { title: "اختار مسارك", text: "برمجة، تصميم، تسويق، ذكاء اصطناعي أو بيانات. مش عارف تبدأ منين؟ كل كورس ليه صفحة بتقولك مناسب لمين." },
    { title: "شوف المنهج", text: "المنهج ظاهر قبل الدفع. الحصة مباشرة مع الدفعة على Google Meet أو في القاعة، وتسجيل الحصة يتضاف بعدها." },
    { title: "ادفع وادخل الكورس", text: "بعد الدفع تختار أونلاين على Google Meet أو حضور القاعة، والكورس يتفتح في حسابك." },
    { title: "خد شهادتك", text: "كمّل الدروس واعمل مشروعك، واستلم شهادة PDF فيها رابط المشروع ورقم تحقق يتراجع من بره. في كل كورس للكبار، لحد 5 بياخدوا مكالمة واحدة لمراجعة الـ CV." },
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
      { q: "الفيديوهات متسجلة؟", a: "أيوه. الحصة مباشرة مع الدفعة على Google Meet أو في القاعة، وكل حصة بتتسجل والتسجيل يظهر في الدرس بعدها." },
      { q: "أتعلم أونلاين ولا في القاعة؟", a: "وقت التسجيل بتختار أونلاين، فتلاقي حصص الدفعة الشغالة في حسابك، أو حضوري لو الكورس مكتوب عليه قاعة. الحصة الجاية بتظهر لوحدها." },
      { q: "لو أنا مبتدئ تمامًا أقدر أبدأ؟", a: "أيوه. كورسات التأسيس مش طالبة خلفية. الكورس المتقدم مكتوب عليه المستوى المطلوب." },
      { q: "هلاقي الدروس بعد ما أخلص؟", a: "المنهج وتسجيلات الحصص يفضلوا في حسابك بعد ما تخلص." },
      { q: "هاخد شهادة؟", a: "أيوه. بعد ما تكمّل الدروس وتسلّم المشروع، الشهادة بتنزل PDF وفيها رابط المشروع ورقم تحقق." },
      { q: "الدفع بيتم إزاي؟", a: "إنستا باي على 01270146047، أو فودافون كاش على 01065344806. بعد مراجعة التحويل الكورس يتفتح في حسابك. الكورس من 4000 جنيه ينفع يتقسم قسطين: يتفتح بعد القسط الأول، والشهادة وآخر الدروس بعد التاني خلال 30 يوم." },
      { q: "فيه مساعدة في الـ CV بعد الكورس؟", a: "أي حد يخلّص يلاقي خطوات يحط بيها المشروع على الـ CV. وفي كل كورس للكبار، ريمون بيأكد لحد 5 مقاعد لمكالمة واحدة حوالي 45 دقيقة: مراجعة الـ CV والبورتفوليو وفين التقديم. المكالمة خلال أسبوعين من تأكيد المقعد، والتعيين قرار الشركة. كورسات الأطفال مش داخلة." },
    ],
  },
  final: { title: "احضر أونلاين أو في القاعة.", body: "المنهج ظاهر قبل الدفع. الحصة مباشرة مع الدفعة على Google Meet أو في القاعة، وتسجيل الحصة يتضاف بعدها.", cta: "شوف الكورسات" },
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
    after: "بعد الكورس",
  },
  career: {
    cardTitle: "بعد الكورس",
    cardLines: [
      "لحد 5 مقاعد لمن يخلّص ويسلّم المشروع.",
      "مكالمة واحدة مع ريمون، حوالي 45 دقيقة.",
      "مراجعة الـ CV والبورتفوليو، وفين تقدّم.",
    ],
    cardLink: "إزاي تحط المشروع على الـ CV",
    eyebrow: "بعد الكورس",
    title: "مراجعة الـ CV",
    intro: "أي حد يخلّص الكورس يقدر يحط المشروع على الـ CV بالخطوات دي. وفي كل كورس للكبار، ريمون بيأكد لحد 5 مقاعد لمكالمة مراجعة واحدة.",
    everyoneTitle: "لكل اللي يخلّصوا",
    everyone: [
      "اكتب سطر واحد: اسم المشروع، الأداة اللي استخدمتها، والنتيجة اللي طلعت.",
      "حط رابط المشروع تحت التعليم أو تحت المشاريع.",
      "اكتب اسم الكورس، ولو حابب حط رقم الشهادة لأن أي حد يقدر يراجعه من صفحة التحقق.",
      "الجملة تبقى على المشروع نفسه: عملت إيه، وبإيه، وطلع إيه.",
    ],
    seatsTitle: "مقاعد المراجعة",
    seats: [
      "لحد 5 مقاعد في كل كورس للكبار، مش 5 على الأكاديمية كلها.",
      "المقعد لمن خلّص الدروس، وسلّم المشروع، ودفع المبلغ كامل، وحضر أثناء الكورس.",
      "ريمون هو اللي بيأكد المقاعد، والتأكيد يظهر في حسابك.",
      "المكالمة واحدة، حوالي 45 دقيقة، خلال أسبوعين من التأكيد. فيها تعديل الـ CV والبورتفوليو، وفين وإزاي تقدّم.",
      "التعيين قرار الشركة اللي بتقدّم لها.",
      "كورسات الأطفال مش داخلة في المقاعد دي.",
    ],
    knowTitle: "إزاي تعرف إن المقعد بتاعك",
    know: [
      "لما تخلّص الشروط، الحساب يقول إنك ضمن اللي ريمون بيختار منهم.",
      "لما المقعد يتأكد، الحساب يظهر كده، وتقدر تبعت على واتساب عشان تتفقوا على المعاد.",
    ],
    pool: "خلّصت الدروس، والدفع كامل، والمشروع متسجل. أنت ضمن اللي ريمون بيختار منهم لمراجعة الـ CV. المقاعد لحد 5 في الكورس ده.",
    granted: "مقعد المراجعة اتأكد. مكالمة واحدة حوالي 45 دقيقة خلال أسبوعين من التأكيد.",
    hint: "بعد ما تخلّص الدروس وتسلّم المشروع والدفع يبقى كامل، تدخل في اختيار لحد 5 مقاعد لمراجعة الـ CV.",
    bookCall: "حدد معاد المكالمة على واتساب",
    whatsapp: "أهلاً، مقعد مراجعة الـ CV في كورس {title} اتأكد. عايز نحدد معاد المكالمة.",
    diploma: "كل كورس كبار جوه الدبلومة ليه لحد 5 مقاعد لمراجعة CV واحدة مع ريمون، بعد إتمام الكورس وتسليم مشروعه.",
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
    home: "الرئيسية",
    certificate: "شهادة إتمام",
    duration: "المدة",
    method: "طريقة التعلم",
    vodafone: "فودافون كاش",
    installment: "أو قسطين: {first} دلوقتي، و{second} خلال 30 يوم. الكورس يتفتح بعد القسط الأول.",
    installmentShort: "قسطين: {first} دلوقتي، و{second} خلال 30 يوم",
    tools: "الأدوات اللي هتستخدمها",
    projects: "مشاريع البورتفوليو",
    roles: "الكورس بيجهّزك لإيه",
    rolesNote: "دي مسارات شغل ممكن تقدم عليها بمشروعك. مش وعد بوظيفة، والنتيجة بتعتمد على مستواك ومشروعك.",
    start: "محتاج إيه قبل ما تبدأ",
    formats: "تحضر إزاي",
    formatsOnline: "أونلاين على Google Meet، ونفس المنهج والمشروع والشهادة.",
    formatsHall: "أو في القاعة لو الكورس مكتوب عليه حضوري، والحضور بيتسجل على الحصة.",
    formatsSame: "تسجيل الحصة بيظهر في الدرس بعد ما الحصة تخلص.",
    ready: "بعد ما تخلص",
    readyLines: [
      "تجمع مشاريع الكورس في ملف أعمال من شغلك أنت.",
      "تكتب السيرة وLinkedIn من المشاريع دي، من غير مبالغة.",
      "تتدرّب على أسئلة المقابلة عن المشروع. المكالمة الخاصة لحد 5 طلاب متميزين.",
    ],
    courseFaq: "أسئلة عن الكورس",
  },
  checkout: {
    back: "رجوع لصفحة الكورس",
    title: "الاشتراك في",
    intro: "حوّل على إنستا باي أو فودافون كاش، وبعد المراجعة الكورس يتفتح في حسابك.",
    payNote: "اختار إنستا باي أو فودافون كاش.",
    stepTransfer: "التحويل",
    transferTo: "على واحد من الرقمين",
    instapay: "إنستا باي",
    vodafone: "فودافون كاش",
    stepRecord: "سجّل التحويل",
    attendance: "طريقة الحضور",
    online: "أونلاين: حصص على Google Meet",
    hall: "حضوري: حضور القاعة",
    onlineOnly: "الكورس ده أونلاين فقط.",
    paidInstapay: "حوّلت على إنستا باي",
    paidVodafone: "حوّلت على فودافون كاش",
    reference: "رقم العملية لو ظاهر في التحويل",
    recorded: "سجّلت التحويل",
    login: "ادخل",
    register: "سجّل حساب",
    linkPayment: "عشان نربط التحويل بيك.",
    sendReceipt: "ابعت الإيصال على واتساب",
    stepLearn: "ابدأ التعلم",
    afterPay: "بعد تأكيد التحويل الكورس يظهر في حسابك. للمساعدة:",
    duration: "المدة",
    method: "طريقة التعلم",
    total: "الإجمالي",
    priceNote: "السعر بالجنيه. الاسترجاع خلال 7 أيام بشروط، اقرا",
    refund: "سياسة الاسترجاع",
    receipt: "أهلاً، حوّلت {price} جنيه للاشتراك في كورس {title}. دي صورة الإيصال، واسمي: ",
    plan: "طريقة الدفع",
    payFull: "دفعة واحدة",
    paySplit: "قسطين",
    splitNote: "القسط الأول {first}، والتاني {second} خلال 30 يوم من تأكيد الأول. الكورس يتفتح بعد القسط الأول، والشهادة بعد التاني.",
    secondIntro: "القسط الأول متسجل. حوّل الباقي، وبعد المراجعة الشهادة وآخر الدروس يتفتحوا.",
    receiptPart: "أهلاً، حوّلت {price} جنيه، القسط {part} من {parts}، للاشتراك في كورس {title}. دي صورة الإيصال، واسمي: ",
    sendFirst: "ابعت إيصال القسط الأول على واتساب",
  },
  contact: {
    eyebrow: "تواصل",
    title: "عندك سؤال قبل ما تشترك؟",
    body: "كلمني مباشرة وهرد عليك بنفسي: تساعدك تختار الكورس المناسب، أو تعرف المواعيد والأسعار.",
    whatsapp: "واتساب",
    email: "الإيميل",
    linkedin: "لينكدإن",
    wa: "أهلاً، عايز أعرف أكتر عن كورسات أكاديمية ريمون",
  },
  reviews: {
    eyebrow: "الآراء",
    title: "آراء عن الكورسات",
    items: [
      { quote: "الشرح بيقول ليه الخطوة بتتعمل، مش أحفظ الأمر وخلاص. هكمّل الباقي.", course: "Full Stack React + Node" },
      { quote: "حبيت إن المشروع في الآخر حاجة أقدر أحطها في البورتفوليو، مش تمرين يتقفل عليه الملف.", course: "UI/UX" },
      { quote: "الشرح هادي وعلى شغل حقيقي. عرفت أفرق بين الأداة والنتيجة المطلوبة مني.", course: "التسويق الرقمي" },
    ],
  },
  learn: {
    locked: "الدرس مقفول",
    lockedBody: "المنهج ظاهر. باقي الدروس بتتفتح بعد تأكيد الاشتراك، والحصة أونلاين أو في القاعة.",
    subscribe: "اشترك في الكورس",
    join: "ادخل الحصة",
    done: "الدرس متسجل كمكتمل",
    markDone: "خلّصت الدرس",
    login: "ادخل",
    progress: "عشان يتسجل تقدّمك.",
    afterPay: "بعد الاشتراك",
    finished: "خلّصها",
    open: "مفتوح",
    tail: "آخر الدروس والشهادة يتفتحوا بعد القسط التاني.",
    paySecond: "ادفع القسط التاني",
  },
  auth: {
    account: "الحساب",
    loginTitle: "ادخل على حسابك",
    loginBody: "من هنا تشوف كورساتك وتقدّمك وشهادتك.",
    login: "دخول",
    resetDone: "كلمة السر اتغيرت. ادخل بالجديدة.",
    forgot: "نسيت كلمة السر؟",
    noAccount: "معندكش حساب؟",
    registerLink: "سجّل حساب جديد",
    registerTitle: "سجّل حسابك",
    registerBody: "اكتب اسمك وإيميلك وكلمة سر. جيميل أو أي إيميل تاني، والحساب بيتفتح بعد تأكيد الدفع.",
    create: "إنشاء الحساب",
    hasAccount: "عندك حساب؟",
    name: "الاسم",
    email: "الإيميل",
    password: "كلمة السر",
    pending: "لحظة...",
    forgotTitle: "استعادة كلمة السر",
    sent: "لو الإيميل ده متسجل، هتوصلك رسالة فيها رابط تغيير كلمة السر. الرابط يشتغل 30 دقيقة.",
    sentMissing: "لو الرسالة متوصلتش، ابعتلنا على واتساب وبنرجّع لك الدخول.",
    whatsapp: "واتساب",
    expired: "الرابط خلّص أو اتستخدم. اطلب واحد جديد.",
    forgotHint: "اكتب إيميل الحساب، وهنبعتلك رابط تغيير كلمة السر.",
    sendLink: "ابعت الرابط",
    backLogin: "رجوع للدخول",
  },
  stage: {
    badge: "أونلاين أو قاعة",
    marketing: "تسويق",
    ai: "ذكاء اصطناعي",
    certificate: "شهادة إتمام",
    afterProject: "بعد ما تخلص مشروعك",
    aria: "معاينة لدرس داخل أكاديمية ريمون: محرر كود، شريط تقدّم، وشهادة إتمام",
  },
  verify: {
    eyebrow: "الشهادة",
    title: "تحقق من رقم الشهادة",
    body: "اكتب الرقم المكتوب على الشهادة. الصفحة دي مفتوحة لأي حد، من غير حساب.",
    code: "رقم التحقق",
    submit: "راجع الرقم",
    bad: "الرقم ناقص أو شكله مش زي الشهادة.",
  },
  missing: {
    title: "الصفحة دي مش موجودة",
    body: "ممكن الرابط اتغيّر أو اتكتب غلط. ارجع للرئيسية أو شوف الكورسات المتاحة.",
    home: "الرئيسية",
    courses: "شوف الكورسات",
  },
  player: "الحصة المباشرة شغالة مع الدفعة على Google Meet أو في القاعة. تسجيل الحصة بيتحط هنا بعد ما الحصة تخلص.",
  cohort: {
    running: "الدفعة شغالة دلوقتي",
    started: "بدأت",
    nextClass: "الحصة الجاية",
    ends: "آخر حصة في الدفعة",
    nextBatch: "الدفعة الجاية تبدأ",
    seats: "فاضل {left} من {seats} مقعد",
    seatsFull: "المقاعد اكتملت",
    progress: "الحصة {current} من {total}",
    nowModule: "الدفعة هنا",
    doneModule: "اتعملت",
    liveTitle: "الحصة المباشرة",
    liveBody: "الدفعة ماشية. الحصة الجاية {when} على Google Meet أو في القاعة.",
    recording: "كل حصة بتتسجل، والتسجيل بيظهر في الدرس بعد ما الحصة تخلص.",
    mentorTitle: "متابعة المدرّب طول الدفعة",
    mentorBody: "{name} مع الدفعة من أول حصة لآخر حصة. تسأل عن الدرس والمشروع أثناء الكورس، مش بس في الآخر.",
    mentorAsk: "اسأل المدرّب على واتساب",
    mentorMessage: "أهلاً، أنا في دفعة {title} وعايز أسأل المدرّب.",
    certificateTitle: "شهادة الأكاديمية والمشروع",
    certificateBody: "أي حد يخلّص الدروس ويسلّم المشروع ياخد شهادة إتمام من أكاديمية ريمون. الشهادة فيها رابط المشروع النهائي ورقم تحقق يتراجع من بره.",
  },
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
    body: "Classes run live with the current batch on Google Meet or in the hall, and each class recording opens in your account afterward. Each track has its own instructor.",
    pills: ["Online on Meet", "Or in the hall", "No commitment before you decide", "Completion certificate"],
    path: "Choose a path",
    courses: "See courses",
    founderRole: "Founder · programming track",
  },
  stats: { years: "Years in the market", projects: "Client projects delivered", tracks: "Learning tracks", courses: "Courses available" },
  paths: { eyebrow: "Career paths", title: "Pick where you are, not every course", see: "See the path", kids: "Kids courses", startFrom: "Start with", chooseField: "Choose a field" },
  bundles: { eyebrow: "Diplomas", title: "A course bundle, with a clear discount", save: "Save", book: "Book the diploma on WhatsApp", currency: "EGP" },
  catalog: {
    tracksEyebrow: "Tracks",
    tracksTitle: "Seven tracks, each with its own instructor",
    tracksBody: "Open a track to see its courses. Data analysis is not data science, and each track stands on its own.",
    coursesEyebrow: "Courses",
    coursesTitle: "Online or in the hall",
    listingTitle: "All courses",
    listingNote: "Every course is open. Choose a track if you want to narrow the list.",
    listingFiltered: "These are the courses in the track you chose. Choose All to see the full list.",
    seeAll: "See all courses",
    shownAllPreview: "Eight selected courses from different tracks. The full list is on the courses page.",
    shownAllFull: "Every course is open.",
    shownTrackPreview: "The first courses in this track are open. The rest are behind “show the rest”.",
    shownTrackFull: "Every course in the selected track is open.",
    hours: "hours",
    price: "Price",
    pay: "InstaPay",
  },
  how: { eyebrow: "How it works", title: "From the syllabus to the certificate in 4 steps" },
  steps: [
    { title: "Choose a path", text: "Programming, design, marketing, AI, or data. Each course page says who it is for." },
    { title: "Read the syllabus", text: "The syllabus is visible before you pay. Class is live with the batch on Google Meet or in the hall, and the class recording is added afterward." },
    { title: "Pay and join", text: "After payment you choose Google Meet or the hall, and the course opens in your account." },
    { title: "Get your certificate", text: "Finish the lessons, submit the project, and download a PDF with the project link and a public verification number. In each adult course, up to 5 people get one CV review call." },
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
      { q: "Are the lessons recorded?", a: "Yes. Class is live with the batch on Google Meet or in the hall. Every class is recorded, and the recording appears in the lesson afterward." },
      { q: "Online or in the hall?", a: "At checkout you choose online and get the running batch's classes in your account, or the hall when the course offers it. The next class appears on its own." },
      { q: "Can a complete beginner start?", a: "Yes. Foundation courses do not require a background. An advanced course says what it expects." },
      { q: "Do I keep the lessons?", a: "The syllabus and the class recordings stay in your account after you finish." },
      { q: "Is there a certificate?", a: "Yes. After the lessons and the project, you get a PDF with the project link and a verification number." },
      { q: "How do I pay?", a: "InstaPay to 01270146047, or Vodafone Cash to 01065344806. The course opens after the transfer is checked. A course from 4,000 EGP can be split into two payments: it opens after the first, and the certificate and last lessons open after the second, within 30 days." },
      { q: "Is there CV help after the course?", a: "Anyone who finishes gets steps for putting the project on a CV. In each adult course, Remon confirms up to 5 seats for one call of about 45 minutes: a CV and portfolio review, and where to apply. The call is within two weeks of the seat being confirmed, and hiring is the employer's decision. Kids courses are outside this." },
    ],
  },
  final: {
    title: "Join online or in the hall.",
    body: "The syllabus is visible before you pay. Class is live with the batch on Google Meet or in the hall, and the class recording is added afterward.",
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
    after: "After the course",
  },
  career: {
    cardTitle: "After the course",
    cardLines: [
      "Up to 5 seats for people who finish and submit the project.",
      "One call with Remon, about 45 minutes.",
      "A review of the CV, the portfolio, and where to apply.",
    ],
    cardLink: "How to put the project on a CV",
    eyebrow: "After the course",
    title: "CV review",
    intro: "Anyone who finishes a course can put the project on a CV with these steps. In each adult course, Remon confirms up to 5 seats for one review call.",
    everyoneTitle: "For everyone who finishes",
    everyone: [
      "Write one line: the project name, the tool you used, and the result.",
      "Put the project link under education or under projects.",
      "Name the course, and add the certificate number if you want, because anyone can check it on the verification page.",
      "Keep the sentence on the project itself: what you made, with what, and what came out.",
    ],
    seatsTitle: "Review seats",
    seats: [
      "Up to 5 seats in each adult course, not 5 for the whole academy.",
      "A seat is for someone who finished the lessons, submitted the project, paid in full, and attended during the course.",
      "Remon confirms the seats, and the confirmation shows in your account.",
      "The call is once, about 45 minutes, within two weeks of confirmation. It covers the CV, the portfolio, and where and how to apply.",
      "Hiring is the decision of the company you apply to.",
      "Kids courses are outside these seats.",
    ],
    knowTitle: "How you know the seat is yours",
    know: [
      "When you meet the conditions, the account says you are among the people Remon is choosing from.",
      "When the seat is confirmed, the account says so, and you can message on WhatsApp to set the time.",
    ],
    pool: "You finished the lessons, payment is complete, and the project is in. You are among the people Remon is choosing from for a CV review. There are up to 5 seats in this course.",
    granted: "The review seat is confirmed. One call of about 45 minutes, within two weeks of confirmation.",
    hint: "After you finish the lessons, submit the project, and the payment is complete, you enter the choice of up to 5 CV review seats.",
    bookCall: "Set the call time on WhatsApp",
    whatsapp: "Hello, my CV review seat for {title} is confirmed. I want to set the call time.",
    diploma: "Each adult course inside the diploma has up to 5 seats for one CV review with Remon, after that course is finished and its project is submitted.",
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
    home: "Home",
    certificate: "Completion certificate",
    duration: "Length",
    method: "How you attend",
    vodafone: "Vodafone Cash",
    installment: "Or two payments: {first} now, and {second} within 30 days. The course opens after the first.",
    installmentShort: "Two payments: {first} now, and {second} within 30 days",
    tools: "Tools you will use",
    projects: "Portfolio projects",
    roles: "What this prepares you for",
    rolesNote: "These are work paths you can apply to with your project. This is not a job promise, and the result depends on your level and your project.",
    start: "What you need before you start",
    formats: "How you attend",
    formatsOnline: "Online on Google Meet, with the same syllabus, project, and certificate.",
    formatsHall: "Or in the hall if the course says in person, and attendance is recorded on the class.",
    formatsSame: "The class recording appears in the lesson after the class ends.",
    ready: "After you finish",
    readyLines: [
      "Collect the course projects into a portfolio made from your own work.",
      "Write the CV and LinkedIn from those projects, without exaggeration.",
      "Practice interview questions about the project. The private call stays for up to 5 distinguished students.",
    ],
    courseFaq: "Questions about this course",
  },
  checkout: {
    back: "Back to the course",
    title: "Join",
    intro: "Transfer with InstaPay or Vodafone Cash. After the receipt is checked, the course opens in your account.",
    payNote: "Choose InstaPay or Vodafone Cash.",
    stepTransfer: "Transfer",
    transferTo: "to one of these numbers",
    instapay: "InstaPay",
    vodafone: "Vodafone Cash",
    stepRecord: "Record the transfer",
    attendance: "How you will attend",
    online: "Online: classes on Google Meet",
    hall: "In the hall",
    onlineOnly: "This course is online only.",
    paidInstapay: "I transferred with InstaPay",
    paidVodafone: "I transferred with Vodafone Cash",
    reference: "Transfer reference, if it is shown",
    recorded: "I recorded the transfer",
    login: "Log in",
    register: "Create an account",
    linkPayment: "so we can attach the transfer to you.",
    sendReceipt: "Send the receipt on WhatsApp",
    stepLearn: "Start learning",
    afterPay: "After the transfer is confirmed, the course shows in your account. Help:",
    duration: "Length",
    method: "How you attend",
    total: "Total",
    priceNote: "Price in Egyptian pounds. Refunds within 7 days under the",
    refund: "refund policy",
    receipt: "Hello, I transferred {price} EGP for {title}. This is the receipt, and my name is: ",
    plan: "How you pay",
    payFull: "One payment",
    paySplit: "Two payments",
    splitNote: "The first payment is {first}, and the second is {second} within 30 days of the first being confirmed. The course opens after the first, and the certificate after the second.",
    secondIntro: "The first payment is recorded. Transfer the rest, and the certificate and last lessons open after it is checked.",
    receiptPart: "Hello, I transferred {price} EGP, payment {part} of {parts}, for {title}. This is the receipt, and my name is: ",
    sendFirst: "Send the first-payment receipt on WhatsApp",
  },
  contact: {
    eyebrow: "Contact",
    title: "A question before you join?",
    body: "Message me directly and I reply myself, whether you are choosing a course or asking about times and prices.",
    whatsapp: "WhatsApp",
    email: "Email",
    linkedin: "LinkedIn",
    wa: "Hello, I want to know more about Remon Academy courses",
  },
  reviews: {
    eyebrow: "Opinions",
    title: "Opinions about the courses",
    items: [
      { quote: "The explanation says why the step is done, instead of memorizing the command. I will finish the rest.", course: "Full Stack React + Node" },
      { quote: "The final project is something I can put in a portfolio, not an exercise that gets closed and forgotten.", course: "UI/UX" },
      { quote: "The teaching is calm and based on real work. I could tell the tool apart from the result I was asked for.", course: "Digital marketing" },
    ],
  },
  learn: {
    locked: "Lesson locked",
    lockedBody: "The syllabus is visible. The other lessons open after payment, and class is online or in the hall.",
    subscribe: "Join the course",
    join: "Join the class",
    done: "Marked complete",
    markDone: "I finished this lesson",
    login: "Log in",
    progress: "so your progress is saved.",
    afterPay: "After you join",
    finished: "Done",
    open: "Open",
    tail: "The last lessons and the certificate open after the second payment.",
    paySecond: "Pay the second installment",
  },
  auth: {
    account: "Account",
    loginTitle: "Log in",
    loginBody: "From here you see your courses, progress, and certificate.",
    login: "Log in",
    resetDone: "The password changed. Log in with the new one.",
    forgot: "Forgot your password?",
    noAccount: "No account yet?",
    registerLink: "Create one",
    registerTitle: "Create your account",
    registerBody: "Enter your name, email, and a password. Any email works. The course opens after payment is confirmed.",
    create: "Create the account",
    hasAccount: "Already have an account?",
    name: "Name",
    email: "Email",
    password: "Password",
    pending: "One moment...",
    forgotTitle: "Reset your password",
    sent: "If that email is registered, you will get a reset link. The link works for 30 minutes.",
    sentMissing: "If the message does not arrive, WhatsApp us and we will restore access.",
    whatsapp: "WhatsApp",
    expired: "That link expired or was already used. Ask for a new one.",
    forgotHint: "Enter the account email and we will send a reset link.",
    sendLink: "Send the link",
    backLogin: "Back to log in",
  },
  stage: {
    badge: "Online or hall",
    marketing: "Marketing",
    ai: "Artificial intelligence",
    certificate: "Completion certificate",
    afterProject: "After you finish your project",
    aria: "A preview of a lesson at Remon Academy: a code editor, progress, and a certificate",
  },
  verify: {
    eyebrow: "Certificate",
    title: "Check a certificate number",
    body: "Enter the number printed on the certificate. This page is open to anyone, without an account.",
    code: "Verification number",
    submit: "Check the number",
    bad: "The number is missing or does not look like a certificate code.",
  },
  missing: {
    title: "This page does not exist",
    body: "The link may have changed or been typed wrong. Go home or see the courses.",
    home: "Home",
    courses: "See courses",
  },
  player: "The live class is running with the batch on Google Meet or in the hall. The class recording is placed here after the class ends.",
  cohort: {
    running: "This batch is running now",
    started: "Started",
    nextClass: "Next class",
    ends: "Last class of this batch",
    nextBatch: "Next batch starts",
    seats: "{left} of {seats} seats left",
    seatsFull: "Seats are full",
    progress: "Class {current} of {total}",
    nowModule: "Batch is here",
    doneModule: "Done",
    liveTitle: "Live class",
    liveBody: "The batch is underway. The next class is {when} on Google Meet or in the hall.",
    recording: "Every class is recorded, and the recording appears in the lesson after the class ends.",
    mentorTitle: "Instructor follow-up through the batch",
    mentorBody: "{name} stays with the batch from the first class to the last. You can ask about the lesson and the project during the course, not only at the end.",
    mentorAsk: "Ask the instructor on WhatsApp",
    mentorMessage: "Hello, I am in the {title} batch and I want to ask the instructor.",
    certificateTitle: "Academy certificate and project",
    certificateBody: "Anyone who finishes the lessons and submits the project gets a Remon Academy certificate of completion. It carries the final project link and a verification number that can be checked from outside.",
  },
  account: { next: "Next class", join: "Join the class", syllabus: "Continue the syllabus", preview: "See the syllabus" },
};

export const messages: Record<Locale, Messages> = { ar, en };
