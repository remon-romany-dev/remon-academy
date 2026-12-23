import { courseEn } from "@/content/en-courses";
import { moduleDetailsFor } from "@/content/module-details";
import { instructors, type Instructor } from "@/content/instructors";
import { diplomas, goals, type Diploma, type Goal } from "@/content/paths";
import { tracks, type Course, type Track, type TrackId } from "@/content/site";
import type { Locale } from "@/i18n/locale";

const trackEn: Record<TrackId, { title: string; line: string; tags: string[] }> = {
  programming: { title: "Programming", line: "Full websites and mobile apps", tags: ["React", "Flutter", "Android", "Laravel"] },
  it: { title: "IT and networks", line: "Computers, support, and networks through CCNA", tags: ["ICDL", "Support", "CCNA", "Security"] },
  design: { title: "Design", line: "Interfaces and user experience, from idea to prototype", tags: ["Figma", "Photoshop", "Illustrator", "Social"] },
  marketing: { title: "Marketing", line: "Ads, content, and growth that can sell", tags: ["Social", "Content", "Ads", "SEO"] },
  ai: { title: "Artificial intelligence", line: "Tools and automation for the work you already do", tags: ["Prompting", "GenAI", "Agents"] },
  "data-analysis": { title: "Data analysis", line: "Excel, SQL, and dashboards that read the numbers", tags: ["Excel", "SQL", "Power BI"] },
  "data-science": { title: "Data science", line: "Statistics, Python, and models that forecast", tags: ["Python", "Statistics", "Forecasting"] },
};

const goalEn: Record<Goal["slug"], { title: string; line: string; outcome: string }> = {
  beginner: {
    title: "Beginner",
    line: "Still choosing a field",
    outcome: "Pick one field and read its syllabus before you pay.",
  },
  developer: {
    title: "Developer",
    line: "A path into web development work",
    outcome: "Build a complete site and apply with the project.",
  },
  it: {
    title: "IT",
    line: "A path into support and networks",
    outcome: "Work in technical support and understand a local network. Official ICDL or Cisco exam fees are not included.",
  },
};

const diplomaEn: Record<string, { title: string; line: string }> = {
  "web-developer": {
    title: "Web developer diploma",
    line: "Programming foundations, then Full Stack React + Node. A project you can apply with.",
  },
  "it-support": {
    title: "Support and networks diploma",
    line: "From using a computer through CCNA. Official exam fees are not included.",
  },
  "design-social": {
    title: "Design + social",
    line: "Graphics and a social presence in one bundle.",
  },
  "fullstack-ai": {
    title: "Full stack + AI for developers",
    line: "The web project, then AI tools inside programming work.",
  },
};

export function localizeTrack(track: Track, locale: Locale): Track {
  if (locale === "ar") {
    return track;
  }
  const copy = trackEn[track.id];
  return { ...track, title: copy.title, line: copy.line, tags: copy.tags };
}

export function localizeTracks(locale: Locale): Track[] {
  return tracks.map((track) => localizeTrack(track, locale));
}

export function localizeCourse(course: Course, locale: Locale): Course {
  const attendance = locale === "ar" || !course.attendance.includes("حضور")
    ? locale === "ar"
      ? course.attendance
      : "Online"
    : "Online or in the hall";
  if (locale === "ar") {
    return course;
  }
  const copy = courseEn[course.slug];
  if (!copy) {
    return { ...course, attendance };
  }
  return {
    ...course,
    title: copy.title,
    summary: copy.summary,
    audience: copy.audience,
    outcomes: copy.outcomes.length === course.outcomes.length ? copy.outcomes : course.outcomes,
    modules: copy.modules.length === course.modules.length ? copy.modules : course.modules,
    moduleDetails: moduleDetailsFor(course.slug, "en") ?? course.moduleDetails,
    attendance,
  };
}

export function lessonTitle(slug: string, position: number, arabic: string, locale: Locale): string {
  if (locale === "ar") {
    return arabic;
  }
  return courseEn[slug]?.modules[position - 1] ?? arabic;
}

export function localizeGoals(locale: Locale): Goal[] {
  if (locale === "ar") {
    return goals;
  }
  return goals.map((goal) => ({ ...goal, ...goalEn[goal.slug] }));
}

export function localizeDiplomas(locale: Locale): Diploma[] {
  if (locale === "ar") {
    return diplomas;
  }
  return diplomas.map((diploma) => ({ ...diploma, ...diplomaEn[diploma.slug] }));
}

export function personCopy(person: Instructor, locale: Locale): { name: string; role: string; bio: string } {
  return { name: person.name[locale], role: person.role[locale], bio: person.bio[locale] };
}

export { instructors };
