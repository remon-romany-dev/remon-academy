import { kidsSlugs } from "@/content/paths";
import type { Course, TrackId } from "@/content/site";
import type { Locale } from "@/i18n/locale";

export type CourseTool = { name: string; use: string };
export type CourseProject = { title: string; body: string };
export type CourseFaq = { q: string; a: string };

export type CourseExtras = {
  tools: CourseTool[];
  projects: CourseProject[];
  roles: string[];
  start: string[];
  faq: CourseFaq[];
};

type Pair<T> = { ar: T; en: T };

const trackTools: Record<TrackId, Pair<CourseTool[]>> = {
  programming: {
    ar: [
      { name: "VS Code", use: "كتابة الكود وتشغيل المشروع ومراجعة الغلط." },
      { name: "Git وGitHub", use: "حفظ النسخ ورفع المشروع وشرح التعديل." },
      { name: "المتصفح", use: "تجربة الواجهة ومراجعة النتيجة بعد كل خطوة." },
    ],
    en: [
      { name: "VS Code", use: "Write the code, run the project, and review a mistake." },
      { name: "Git and GitHub", use: "Save versions, push the project, and explain a change." },
      { name: "The browser", use: "Try the interface and review the result after each step." },
    ],
  },
  it: {
    ar: [
      { name: "جهاز كمبيوتر", use: "تطبيق خطوات الحصة على نظام حقيقي." },
      { name: "سطر الأوامر", use: "تنفيذ الأمر وقراءة الناتج ورسالة الخطأ." },
      { name: "ملف الملاحظات", use: "توثيق الخطوة والنتيجة قبل التسليم." },
    ],
    en: [
      { name: "A computer", use: "Practice the class steps on a real system." },
      { name: "The command line", use: "Run the command and read the result and the error." },
      { name: "A notes file", use: "Record the step and the result before handover." },
    ],
  },
  design: {
    ar: [
      { name: "أداة التصميم", use: "رسم الشاشة أو الملف اللي الحصة بتطلبه." },
      { name: "ملف المشروع", use: "حفظ الطبقات والنسخ قبل التسليم." },
      { name: "الموبايل", use: "مراجعة المقاس والوضوح بعد التصدير." },
    ],
    en: [
      { name: "The design tool", use: "Draw the screen or the file the class asks for." },
      { name: "The project file", use: "Save layers and versions before handover." },
      { name: "A phone", use: "Check size and clarity after export." },
    ],
  },
  marketing: {
    ar: [
      { name: "Google Sheets", use: "ترتيب الخطة والأرقام ومراجعة النتيجة." },
      { name: "Google Docs", use: "كتابة النص ومراجعته قبل النشر." },
      { name: "حساب المنصة", use: "تجربة المنشور أو الحملة على إعداد واضح." },
    ],
    en: [
      { name: "Google Sheets", use: "Order the plan and the numbers and review the result." },
      { name: "Google Docs", use: "Write the text and review it before publishing." },
      { name: "The platform account", use: "Try the post or the campaign with a clear setting." },
    ],
  },
  ai: {
    ar: [
      { name: "ChatGPT أو Claude أو Gemini", use: "تجربة الأمر ومراجعة الناتج قبل الاعتماد عليه." },
      { name: "ملف المصدر", use: "مقارنة إجابة الأداة بالمعلومة الأصلية." },
      { name: "المتصفح", use: "فتح الأداة وحفظ التجربة والملاحظة." },
    ],
    en: [
      { name: "ChatGPT, Claude, or Gemini", use: "Try the prompt and review the output before relying on it." },
      { name: "The source file", use: "Compare the tool's answer with the original information." },
      { name: "The browser", use: "Open the tool and save the trial and the note." },
    ],
  },
  "data-analysis": {
    ar: [
      { name: "Excel", use: "تنظيف الجدول والحساب والرسم." },
      { name: "ملف البيانات", use: "مراجعة الرقم قبل التسليم ومطابقته بالمصدر." },
      { name: "Power Query أو SQL", use: "تجهيز البيانات حسب وحدة الكورس." },
    ],
    en: [
      { name: "Excel", use: "Clean the table, calculate, and chart." },
      { name: "The data file", use: "Check the number before handover and match it to the source." },
      { name: "Power Query or SQL", use: "Prepare the data for the course unit." },
    ],
  },
  "data-science": {
    ar: [
      { name: "Python", use: "قراءة الملف وتنظيفه وحساب النتيجة." },
      { name: "Jupyter", use: "تشغيل التحليل وإعادة الخطوات بنفس الترتيب." },
      { name: "pandas", use: "التعامل مع الجدول والأعمدة والقيم الناقصة." },
    ],
    en: [
      { name: "Python", use: "Read the file, clean it, and calculate the result." },
      { name: "Jupyter", use: "Run the analysis and repeat the steps in the same order." },
      { name: "pandas", use: "Work with the table, the columns, and missing values." },
    ],
  },
};

const trackRoles: Record<TrackId, Pair<string[]>> = {
  programming: {
    ar: ["مطوّر واجهات", "مطوّر تطبيقات", "مطوّر مواقع"],
    en: ["Frontend developer", "Application developer", "Web developer"],
  },
  it: {
    ar: ["دعم فني", "فني شبكات", "مساعد تشغيل أنظمة"],
    en: ["Technical support", "Network technician", "Systems operations assistant"],
  },
  design: {
    ar: ["مصمم واجهات", "مصمم جرافيك", "مصمم محتوى بصري"],
    en: ["Interface designer", "Graphic designer", "Visual content designer"],
  },
  marketing: {
    ar: ["مسوّق محتوى", "مسوّق سوشيال", "مساعد حملات"],
    en: ["Content marketer", "Social media marketer", "Campaign assistant"],
  },
  ai: {
    ar: ["مساعد شغل بأدوات الذكاء الاصطناعي", "منسّق أتمتة", "كاتب محتوى بمراجعة بشرية"],
    en: ["Work assistant using AI tools", "Automation coordinator", "Content writer with human review"],
  },
  "data-analysis": {
    ar: ["محلل بيانات مبتدئ", "محلل تقارير", "مساعد ذكاء أعمال"],
    en: ["Junior data analyst", "Reporting analyst", "Business intelligence assistant"],
  },
  "data-science": {
    ar: ["محلل بيانات", "مساعد علم بيانات", "محلل نماذج كلاسيكية"],
    en: ["Data analyst", "Data science assistant", "Classical-model analyst"],
  },
};

const specialTools: Record<string, Pair<CourseTool[]>> = {
  "data-bi": {
    ar: [
      { name: "Excel وPower Query", use: "تنظيف الملف وبناء داشبورد يتحدّث." },
      { name: "PostgreSQL", use: "كتابة استعلام التقرير ومراجعة تكرار الصفوف بعد الربط." },
      { name: "Power BI", use: "بناء النموذج والمقاييس ونشر التقرير بصلاحيات الصف." },
      { name: "Python وpandas", use: "تنظيف ملف كبير ومطابقة الرقم مع SQL وPower BI." },
      { name: "GitHub", use: "حفظ المشروع وملف الشرح." },
    ],
    en: [
      { name: "Excel and Power Query", use: "Clean the file and build a dashboard that refreshes." },
      { name: "PostgreSQL", use: "Write the report query and check repeated rows after a join." },
      { name: "Power BI", use: "Build the model and measures and publish the report with row access." },
      { name: "Python and pandas", use: "Clean a large file and match the number with SQL and Power BI." },
      { name: "GitHub", use: "Save the project and the explanation file." },
    ],
  },
  "qa-automation": {
    ar: [
      { name: "Jira", use: "تسجيل الخطأ ومتابعته لحد الإغلاق." },
      { name: "Postman", use: "اختبار الواجهة البرمجية وتوثيق الرد." },
      { name: "Playwright", use: "أتمتة المسار على أكتر من متصفح وفحص إمكانية الوصول." },
      { name: "Selenium وCypress", use: "تجربة أداة تانية ومقارنة النتيجة." },
      { name: "GitHub Actions", use: "تشغيل الاختبارات بعد كل تعديل." },
    ],
    en: [
      { name: "Jira", use: "Log the bug and follow it until it is closed." },
      { name: "Postman", use: "Test the API and document the response." },
      { name: "Playwright", use: "Automate the path on more than one browser and check accessibility." },
      { name: "Selenium and Cypress", use: "Try another tool and compare the result." },
      { name: "GitHub Actions", use: "Run the tests after every change." },
    ],
  },
  "cybersecurity-soc": {
    ar: [
      { name: "Wireshark", use: "قراءة حركة الشبكة وكتابة ملاحظة بالمصدر والوقت." },
      { name: "Wazuh أو Splunk", use: "متابعة التنبيه وترتيب الأولوية." },
      { name: "Microsoft Sentinel وKQL", use: "البحث في السجلات وتأكيد النتيجة من الحدث الخام." },
      { name: "Sysmon", use: "قراءة أحداث الجهاز وبناء خط زمني دفاعي." },
      { name: "Sigma", use: "كتابة قاعدة كشف ومراجعة الضوضاء." },
    ],
    en: [
      { name: "Wireshark", use: "Read network traffic and write a note with the source and the time." },
      { name: "Wazuh or Splunk", use: "Follow the alert and order the priority." },
      { name: "Microsoft Sentinel and KQL", use: "Search the logs and confirm the result from the raw event." },
      { name: "Sysmon", use: "Read device events and build a defensive timeline." },
      { name: "Sigma", use: "Write a detection rule and review the noise." },
    ],
  },
  "embedded-systems": {
    ar: [
      { name: "Arduino", use: "أول برنامج وقراءة الحساس." },
      { name: "ESP32", use: "نقل نفس الفكرة للوحة أحدث بعد Arduino." },
      { name: "Wokwi", use: "تجربة الدائرة لو طقم القطع لسه موصلش." },
      { name: "جهاز القياس", use: "قراءة الجهد قبل التشغيل وبعده." },
    ],
    en: [
      { name: "Arduino", use: "The first program and a sensor reading." },
      { name: "ESP32", use: "Move the same idea to a newer board after Arduino." },
      { name: "Wokwi", use: "Try the circuit if the parts kit has not arrived yet." },
      { name: "A meter", use: "Read the voltage before and after powering." },
    ],
  },
  iot: {
    ar: [
      { name: "Raspberry Pi", use: "تشغيل الجهاز وقراءة الحساس." },
      { name: "MQTT", use: "إرسال القراءة ومتابعة وصولها." },
      { name: "Node-RED", use: "لوحة متابعة وتنبيه لما القراءة تعدّي الحد." },
      { name: "Wokwi أو محاكي", use: "تجربة الربط لو اللوحة لسه مش معاك." },
    ],
    en: [
      { name: "Raspberry Pi", use: "Start the device and read the sensor." },
      { name: "MQTT", use: "Send the reading and follow whether it arrives." },
      { name: "Node-RED", use: "A monitoring board and an alert when the reading crosses the limit." },
      { name: "Wokwi or a simulator", use: "Try the connection if the board is not with you yet." },
    ],
  },
  "fullstack-react-node": {
    ar: [
      { name: "HTML وCSS وJavaScript", use: "بناء الصفحة والتفاعل." },
      { name: "React وTypeScript", use: "واجهة مقسّمة لمكوّنات." },
      { name: "Node وExpress", use: "السيرفر والواجهة البرمجية." },
      { name: "SQL", use: "حفظ بيانات المشروع وربط الجداول." },
      { name: "GitHub", use: "رفع المشروع وشرح النسخة المنشورة." },
    ],
    en: [
      { name: "HTML, CSS, and JavaScript", use: "Build the page and the interaction." },
      { name: "React and TypeScript", use: "An interface split into components." },
      { name: "Node and Express", use: "The server and the API." },
      { name: "SQL", use: "Save the project data and join the tables." },
      { name: "GitHub", use: "Push the project and explain the published version." },
    ],
  },
  "workflow-automation": {
    ar: [
      { name: "n8n", use: "بناء مسار الأتمتة وتشغيله ومراجعة كل رقم." },
      { name: "Google Sheets", use: "مصدر البيانات ومطابقة الناتج." },
      { name: "Webhook", use: "استقبال الطلب من غير تكرار السجل." },
      { name: "نموذج ذكاء اصطناعي", use: "خطوة تصنيف أو استخراج، وبعدها مراجعة بشرية." },
      { name: "Power Automate أو أداة سطح مكتب", use: "مقدمة لأتمتة خطوة يدوية متكررة." },
    ],
    en: [
      { name: "n8n", use: "Build the automation path, run it, and check every number." },
      { name: "Google Sheets", use: "The data source and matching the result." },
      { name: "A webhook", use: "Receive the request without duplicating the record." },
      { name: "An AI model", use: "A classification or extraction step, followed by a human review." },
      { name: "Power Automate or a desktop tool", use: "An introduction to automating a repeated manual step." },
    ],
  },
};

const specialRoles: Record<string, Pair<string[]>> = {
  "workflow-automation": {
    ar: ["منسّق أتمتة", "مساعد تشغيل عمليات", "مسؤول متابعة المسارات"],
    en: ["Automation coordinator", "Operations assistant", "Workflow specialist"],
  },
};

const specialProjects: Record<string, Pair<CourseProject[]>> = {
  "data-bi": {
    ar: [
      { title: "تقرير مبيعات شهري", body: "ملف Excel فيه جداول محورية، والرقم مطابق للمصدر بعد التنظيف." },
      { title: "مراجعة مبيعات من قاعدة البيانات", body: "استعلام SQL بيجاوب سؤال الشغل، ومن غير صفوف متكررة بعد الربط." },
      { title: "داشبورد Power BI", body: "نموذج وفلاتر ونشر، مع صلاحية صف لو التقرير فيه أكتر من فريق." },
      { title: "مشروع المطابقة", body: "نفس الرقم من SQL وPython وPower BI، مع ملف شرح على GitHub." },
    ],
    en: [
      { title: "Monthly sales report", body: "An Excel file with PivotTables, and the number matches the source after cleaning." },
      { title: "Sales review from the database", body: "A SQL query that answers the work question, without repeated rows after the join." },
      { title: "Power BI dashboard", body: "A model, filters, and publishing, with row access if more than one team uses the report." },
      { title: "The matching project", body: "The same number from SQL, Python, and Power BI, with an explanation file on GitHub." },
    ],
  },
  "fullstack-react-node": {
    ar: [
      { title: "صفحة شخصية", body: "صفحة متجاوبة على الموبايل والكمبيوتر." },
      { title: "متجر بواجهة React", body: "قائمة منتجات وصفحة تفاصيل وبحث." },
      { title: "لوحة تحكم", body: "بيانات جاية من الواجهة البرمجية وتتحدّث بعد التعديل." },
      { title: "المشروع النهائي المنشور", body: "واجهة وسيرفر وقاعدة بيانات، والمشروع شغال على النت." },
    ],
    en: [
      { title: "Personal page", body: "A page that works on phone and computer." },
      { title: "Store with a React interface", body: "A product list, a details page, and search." },
      { title: "Dashboard", body: "Data from the API that updates after a change." },
      { title: "The published final project", body: "Interface, server, and database, with the project working online." },
    ],
  },
  "workflow-automation": {
    ar: [
      { title: "تقرير أسبوعي", body: "مسار n8n بيحسب الرقم ويبعته، والرقم متطابق مع الجدول." },
      { title: "استقبال طلب", body: "Webhook بيحفظ الطلب مرة واحدة حتى لو الرسالة اتكررت." },
      { title: "مراجعة مستند", body: "استخراج بالذكاء الاصطناعي، وبعده موافقة بشرية قبل الحفظ." },
      { title: "المشروع النهائي", body: "أتمتة كاملة من الطلب للتسليم، مع ملف تشغيل وشرح." },
    ],
    en: [
      { title: "Weekly report", body: "An n8n path that calculates the number and sends it, matched to the sheet." },
      { title: "Request intake", body: "A webhook that saves the request once even if the message repeats." },
      { title: "Document review", body: "AI extraction, then a human approval before saving." },
      { title: "The final project", body: "A full automation from the request to handover, with a run file and an explanation." },
    ],
  },
};

function kids(slug: string): boolean {
  return (kidsSlugs as readonly string[]).includes(slug);
}

function startNeeds(course: Course, locale: Locale): string[] {
  const hall = course.attendance.includes("حضور");
  if (locale === "ar") {
    const lines = [
      "لابتوب شخصي. الأكاديمية مش بتوفر أجهزة للطلاب.",
      "إنترنت ثابت، ومتصفح محدّث.",
      hall ? "تقدر تحضر أونلاين، أو في القاعة لو الموعد مناسب." : "الحضور أونلاين على Google Meet.",
    ];
    if (kids(course.slug)) {
      lines.push("ولي الأمر يتابع مع الطفل وقت الحصة والمشروع.");
    }
    if (course.slug === "data-bi" || course.slug === "power-bi" || course.slug === "excel-analysis") {
      lines.push("Power BI Desktop بيشتغل على ويندوز. Excel المكتبي ممكن يحتاج اشتراك، وExcel على الويب ينفع للبداية.");
    }
    if (course.track === "design") {
      lines.push("برامج أدوبي لو الكورس بيستخدمها بتكون على حساب الطالب. البديل المجاني يتقال في أول حصة لو موجود.");
    }
    if (course.slug === "embedded-systems" || course.slug === "iot") {
      lines.push("طقم القطع مطلوب للتجربة على الجهاز. لحد ما يوصل، التجربة تكون على المحاكي.");
    }
    if (course.slug === "icdl") {
      lines.push("رسوم امتحان ICDL الرسمي مش ضمن سعر الكورس.");
    }
    if (course.slug === "ccna") {
      lines.push("رسوم امتحان سيسكو الرسمي مش ضمن سعر الكورس.");
    }
    if (course.slug === "pc-support") {
      lines.push("رسوم امتحان الدعم الفني الرسمي مش ضمن سعر الكورس.");
    }
    return lines;
  }
  const lines = [
    "Your own laptop. The academy does not provide computers for students.",
    "A stable internet connection and an up-to-date browser.",
    hall ? "You can attend online, or in the hall if the time suits you." : "Attendance is online on Google Meet.",
  ];
  if (kids(course.slug)) {
    lines.push("A parent follows with the child during the class and the project.");
  }
  if (course.slug === "data-bi" || course.slug === "power-bi" || course.slug === "excel-analysis") {
    lines.push("Power BI Desktop runs on Windows. Desktop Excel may need a subscription, and Excel on the web is enough to start.");
  }
  if (course.track === "design") {
    lines.push("Adobe apps, if the course uses them, are paid by the student. A free alternative is named in the first class if one exists.");
  }
  if (course.slug === "embedded-systems" || course.slug === "iot") {
    lines.push("A parts kit is needed to try the device. Until it arrives, practice stays on the simulator.");
  }
  if (course.slug === "icdl") {
    lines.push("The official ICDL exam fee is not included in the course price.");
  }
  if (course.slug === "ccna") {
    lines.push("The official Cisco exam fee is not included in the course price.");
  }
  if (course.slug === "pc-support") {
    lines.push("The official support exam fee is not included in the course price.");
  }
  return lines;
}

function faqFor(course: Course, locale: Locale): CourseFaq[] {
  const hall = course.attendance.includes("حضور");
  if (locale === "ar") {
    return [
      { q: "الكورس مدته قد إيه؟", a: `${course.hours} ساعة، مع الدفعة الشغالة.` },
      { q: "أحضر أونلاين ولا في القاعة؟", a: hall ? "الاتنين. المنهج والمشروع والشهادة واحد." : "أونلاين على Google Meet." },
      { q: "هاخد شهادة؟", a: "أيوه. شهادة الأكاديمية بعد إنهاء الدروس وتسليم المشروع، وفيها رابط المشروع ورقم تحقق." },
      { q: "الدفع إزاي؟", a: course.priceEgp >= 4000 ? "إنستا باي أو فودافون كاش. الكورس ينفع يتقسم قسطين." : "إنستا باي أو فودافون كاش. الكورس ده دفعة واحدة." },
    ];
  }
  return [
    { q: "How long is the course?", a: `${course.hours} hours, with the running batch.` },
    { q: "Do I attend online or in the hall?", a: hall ? "Both. The syllabus, the project, and the certificate are the same." : "Online on Google Meet." },
    { q: "Do I get a certificate?", a: "Yes. An academy certificate after finishing the lessons and submitting the project, with the project link and a verification number." },
    { q: "How do I pay?", a: course.priceEgp >= 4000 ? "InstaPay or Vodafone Cash. The course can be split into two payments." : "InstaPay or Vodafone Cash. This course is one payment." },
  ];
}

export function courseExtras(course: Course, locale: Locale): CourseExtras {
  const tools = specialTools[course.slug]?.[locale] ?? trackTools[course.track][locale];
  const projects =
    specialProjects[course.slug]?.[locale] ??
    (course.moduleDetails ?? []).slice(0, 4).map((detail, index) => ({
      title: course.modules[index] ?? detail.build[0] ?? course.title,
      body: detail.build[0] ?? detail.result,
    }));
  return {
    tools,
    projects,
    roles: kids(course.slug) ? [] : (specialRoles[course.slug]?.[locale] ?? trackRoles[course.track][locale]),
    start: startNeeds(course, locale),
    faq: faqFor(course, locale),
  };
}
