import type { MeetingKind, StudyMode } from "@prisma/client";
import { connection } from "next/server";
import { courses as fileCourses, type TrackId } from "@/content/site";
import type { Locale } from "@/i18n/locale";

const JOIN_WINDOW_MS = 2 * 60 * 60 * 1000;

export function meetingKindLabel(kind: MeetingKind, locale: Locale = "ar"): string {
  const english = locale === "en";
  switch (kind) {
    case "online":
      return english ? "Online" : "أونلاين";
    case "hall":
      return english ? "Hall" : "قاعة";
    default: {
      const neverKind: never = kind;
      return neverKind;
    }
  }
}

export function courseAllowsHall(attendance: string): boolean {
  return attendance.includes("حضور");
}

export function studyMode(value: string, allowsHall: boolean): StudyMode {
  return value === "hall" && allowsHall ? "hall" : "online";
}

export function studyModeLabel(mode: StudyMode, locale: Locale = "ar"): string {
  const english = locale === "en";
  switch (mode) {
    case "online":
      return english ? "Online" : "أونلاين";
    case "hall":
      return english ? "In the hall" : "حضوري";
    default: {
      const neverMode: never = mode;
      return neverMode;
    }
  }
}

export function parseCairoDateTime(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) {
    return null;
  }
  const [day, time] = value.split("T");
  const [year, month, date] = day.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const parsed = atCairo(year, month, date, hour, minute);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

const cairoStampFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Cairo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const cairoDayFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Africa/Cairo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "short",
});

const cairoClockFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const sentenceFormatters: Record<Locale, Intl.DateTimeFormat> = {
  ar: new Intl.DateTimeFormat("ar-EG", {
    timeZone: "Africa/Cairo",
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
  }),
  en: new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
  }),
};

const cairoInstantCache = new Map<string, number>();

function partValue(parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes) {
  return parts.find((item) => item.type === type)?.value ?? "";
}

export function cairoInputValue(date: Date): string {
  const parts = cairoStampFormatter.formatToParts(date);
  return `${partValue(parts, "year")}-${partValue(parts, "month")}-${partValue(parts, "day")}T${partValue(parts, "hour")}:${partValue(parts, "minute")}`;
}

export function formatCairo(date: Date, locale: Locale = "ar"): string {
  return sentenceFormatters[locale].format(date);
}

const WEEKDAY: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

/** يومان في الأسبوع لكل مسار. المعاد اللي يعدّي مش بيتولد تاني. */
const trackSlots: Record<TrackId, { weekday: number; hour: number; minute: number }[]> = {
  programming: [
    { weekday: 6, hour: 18, minute: 0 },
    { weekday: 2, hour: 19, minute: 0 },
  ],
  it: [
    { weekday: 0, hour: 17, minute: 0 },
    { weekday: 3, hour: 19, minute: 0 },
  ],
  design: [
    { weekday: 1, hour: 18, minute: 0 },
    { weekday: 4, hour: 17, minute: 0 },
  ],
  marketing: [
    { weekday: 6, hour: 16, minute: 0 },
    { weekday: 3, hour: 18, minute: 0 },
  ],
  ai: [
    { weekday: 0, hour: 19, minute: 0 },
    { weekday: 2, hour: 18, minute: 0 },
  ],
  "data-analysis": [
    { weekday: 1, hour: 19, minute: 0 },
    { weekday: 4, hour: 18, minute: 0 },
  ],
  "data-science": [
    { weekday: 6, hour: 19, minute: 0 },
    { weekday: 3, hour: 17, minute: 0 },
  ],
};

type Slot = { weekday: number; hour: number; minute: number };

function catalogIndex(slug: string): number {
  const index = fileCourses.findIndex((course) => course.slug === slug);
  if (index >= 0) {
    return index;
  }
  let hash = 0;
  for (let cursor = 0; cursor < slug.length; cursor += 1) {
    hash = (hash * 31 + slug.charCodeAt(cursor)) >>> 0;
  }
  return fileCourses.length + (hash % 40);
}

/** معاد ثابت لكل كورس، مختلف عن باقي الكورسات في اليوم والساعة والدقيقة. */
export function slotsForCourse(slug: string): Slot[] {
  const index = catalogIndex(slug);
  const weekday = index % 7;
  const hour = 16 + (Math.floor(index / 7) % 5);
  const minute = (Math.floor(index / 35) % 4) * 15;
  const secondWeekday = (weekday + 3) % 7;
  const secondHour = 16 + ((Math.floor(index / 7) + 2) % 5);
  const secondMinute = ((Math.floor(index / 35) + 1 + (index % 3)) % 4) * 15;
  return [
    { weekday, hour, minute },
    { weekday: secondWeekday, hour: secondHour, minute: secondMinute },
  ];
}

function cairoDay(date: Date): { year: number; month: number; day: number; weekday: number } {
  const parts = cairoDayFormatter.formatToParts(date);
  return {
    year: Number(partValue(parts, "year")),
    month: Number(partValue(parts, "month")),
    day: Number(partValue(parts, "day")),
    weekday: WEEKDAY[partValue(parts, "weekday")] ?? 0,
  };
}

function atCairo(year: number, month: number, day: number, hour: number, minute: number): Date {
  const key = `${year}-${month}-${day}-${hour}-${minute}`;
  const cached = cairoInstantCache.get(key);
  if (cached !== undefined) {
    return new Date(cached);
  }
  const pad = (value: number) => String(value).padStart(2, "0");
  const stamp = `${year}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}:00`;
  for (const offset of ["+02:00", "+03:00"]) {
    const date = new Date(`${stamp}${offset}`);
    const clock = cairoClock(date);
    const shown = cairoDay(date);
    if (shown.year === year && shown.month === month && shown.day === day && clock.hour === hour && clock.minute === minute) {
      if (cairoInstantCache.size > 8000) {
        cairoInstantCache.clear();
      }
      cairoInstantCache.set(key, date.getTime());
      return date;
    }
  }
  const fallback = new Date(`${stamp}+02:00`);
  cairoInstantCache.set(key, fallback.getTime());
  return fallback;
}

export async function requestNow(): Promise<Date> {
  await connection();
  return new Date();
}

/** أقرب المواعيد الجاية فقط. أي معاد وقته عدّى مش بيرجع. */
export function upcomingSessions(track: TrackId, now: Date, limit = 3): Date[] {
  const slots = trackSlots[track];
  const found: Date[] = [];
  const origin = cairoDay(now);
  let cursor = atCairo(origin.year, origin.month, origin.day, 12, 0);
  for (let offset = 0; offset < 28 && found.length < limit; offset += 1) {
    const day = cairoDay(cursor);
    for (const slot of slots) {
      if (slot.weekday !== day.weekday) {
        continue;
      }
      const starts = atCairo(day.year, day.month, day.day, slot.hour, slot.minute);
      if (starts.getTime() > now.getTime()) {
        found.push(starts);
      }
    }
    cursor = new Date(cursor.getTime() + 24 * 60 * 60 * 1000);
  }
  return found.sort((a, b) => a.getTime() - b.getTime()).slice(0, limit);
}

export function visibleSessions(input: {
  track: TrackId;
  groupStartsAt?: string;
  now: Date;
  limit?: number;
}): Date[] {
  const limit = input.limit ?? 3;
  const generated = upcomingSessions(input.track, input.now, limit + 1);
  const dates = [...generated];
  if (input.groupStartsAt) {
    const pinned = new Date(input.groupStartsAt);
    if (!Number.isNaN(pinned.getTime()) && pinned.getTime() > input.now.getTime()) {
      dates.push(pinned);
    }
  }
  const unique = new Map<number, Date>();
  for (const date of dates) {
    unique.set(date.getTime(), date);
  }
  return [...unique.values()].sort((a, b) => a.getTime() - b.getTime()).slice(0, limit);
}

const DAY_MS = 24 * 60 * 60 * 1000;
const SESSION_HOURS = 3;
const INTAKE_EVERY_SESSIONS = 4;
export const DEFAULT_COHORT_SEATS = 12;

export type Cohort = {
  startedAt: Date;
  endsAt: Date;
  nextSession: Date;
  nextCohortAt: Date;
  sessionNumber: number;
  sessionCount: number;
  moduleIndex: number;
  seats: number;
  seatsLeft: number;
  sessions: Date[];
};

function cairoClock(date: Date): { weekday: number; hour: number; minute: number } {
  const day = cairoDay(date);
  const parts = cairoClockFormatter.formatToParts(date);
  return { weekday: day.weekday, hour: Number(partValue(parts, "hour")), minute: Number(partValue(parts, "minute")) };
}

function slotTimeline(slots: Slot[], from: Date, to: Date): Date[] {
  const origin = cairoDay(from);
  let cursor = atCairo(origin.year, origin.month, origin.day, 12, 0);
  const found: Date[] = [];
  while (cursor.getTime() <= to.getTime()) {
    const day = cairoDay(cursor);
    for (const slot of slots) {
      if (slot.weekday !== day.weekday) continue;
      found.push(atCairo(day.year, day.month, day.day, slot.hour, slot.minute));
    }
    cursor = new Date(cursor.getTime() + DAY_MS);
  }
  return found.sort((a, b) => a.getTime() - b.getTime());
}

function cohortStillOpen(timeline: Date[], start: Date, sessionCount: number, now: Date): boolean {
  const startAt = timeline.findIndex((date) => date.getTime() === start.getTime());
  if (startAt < 0) {
    return false;
  }
  const end = timeline[startAt + sessionCount - 1];
  return Boolean(end && end.getTime() + JOIN_WINDOW_MS >= now.getTime());
}

/** دفعة شغالة دلوقتي، ولكل كورس معاد بداية لوحده. لو الإدارة ثبّتت بداية، الدفعة تمشي منها. */
export function courseCohort(input: {
  slug: string;
  track: TrackId;
  hours: number;
  modules?: number;
  groupStartsAt?: string;
  seats?: number;
  seatsTaken?: number;
  now: Date;
}): Cohort {
  const sessionCount = Math.max(4, Math.ceil(Math.max(input.hours, 1) / SESSION_HOURS));
  const modules = Math.max(1, input.modules ?? sessionCount);
  const span = (sessionCount + INTAKE_EVERY_SESSIONS * 3) * 4 * DAY_MS;
  const epoch = new Date("2024-01-06T00:00:00+02:00");
  const weeksBack = Math.floor((input.now.getTime() - span - epoch.getTime()) / (7 * DAY_MS));
  const anchored = new Date(epoch.getTime() + Math.max(0, weeksBack - (weeksBack % 2)) * 7 * DAY_MS);
  const slots = slotsForCourse(input.slug);
  const primary = slots[0] ?? { weekday: 6, hour: 18, minute: 0 };
  const timeline = slotTimeline(slots, anchored, new Date(input.now.getTime() + span));
  const starts = timeline.filter((date) => {
    const clock = cairoClock(date);
    return clock.weekday === primary.weekday && clock.hour === primary.hour && clock.minute === primary.minute;
  });
  const pinned = input.groupStartsAt ? new Date(input.groupStartsAt) : null;
  let startedAt = starts.find((date) => date.getTime() <= input.now.getTime()) ?? timeline[0] ?? input.now;
  for (const start of starts) {
    if (start.getTime() > input.now.getTime()) {
      break;
    }
    if (cohortStillOpen(timeline, start, sessionCount, input.now)) {
      startedAt = start;
    }
  }
  if (pinned && !Number.isNaN(pinned.getTime())) {
    const pinnedStart = starts.find((date) => date.getTime() >= pinned.getTime());
    if (pinnedStart && pinnedStart.getTime() <= input.now.getTime() && cohortStillOpen(timeline, pinnedStart, sessionCount, input.now)) {
      startedAt = pinnedStart;
    }
  }
  const startAt = timeline.findIndex((date) => date.getTime() === startedAt.getTime());
  const sessions = timeline.slice(Math.max(0, startAt), Math.max(0, startAt) + sessionCount);
  const endsAt = sessions[sessions.length - 1] ?? startedAt;
  const upcomingIndex = sessions.findIndex((date) => date.getTime() + JOIN_WINDOW_MS >= input.now.getTime());
  const sessionIndex = upcomingIndex === -1 ? sessions.length - 1 : upcomingIndex;
  const nextSession = sessions[sessionIndex] ?? startedAt;
  const nextCohortAt =
    pinned && !Number.isNaN(pinned.getTime()) && pinned.getTime() > input.now.getTime()
      ? (starts.find((date) => date.getTime() >= pinned.getTime()) ?? pinned)
      : (starts.find((date) => date.getTime() > endsAt.getTime()) ??
        timeline.find((date) => date.getTime() > endsAt.getTime()) ??
        endsAt);
  const seats = input.seats ?? DEFAULT_COHORT_SEATS;
  const seatsLeft = Math.max(0, seats - (input.seatsTaken ?? 0));
  const moduleIndex = Math.min(modules - 1, Math.floor((sessionIndex * modules) / sessionCount));
  return {
    startedAt,
    endsAt,
    nextSession,
    nextCohortAt,
    sessionNumber: sessionIndex + 1,
    sessionCount,
    moduleIndex,
    seats,
    seatsLeft,
    sessions,
  };
}

export function groupSentence(input: {
  track: TrackId;
  slug?: string;
  hours?: number;
  groupStartsAt?: string;
  attendance: string;
  seats?: number;
  seatsTaken?: number;
  now: Date;
  locale?: Locale;
}): string | null {
  const locale = input.locale ?? "ar";
  if (input.slug && input.hours) {
    const cohort = courseCohort({
      slug: input.slug,
      track: input.track,
      hours: input.hours,
      groupStartsAt: input.groupStartsAt,
      seats: input.seats,
      seatsTaken: input.seatsTaken,
      now: input.now,
    });
    const next = formatCairo(cohort.nextSession, locale);
    const started = formatCairo(cohort.startedAt, locale);
    const nextCohort = formatCairo(cohort.nextCohortAt, locale);
    const seats =
      cohort.seatsLeft === 0
        ? locale === "ar"
          ? "المقاعد اكتملت"
          : "Seats are full"
        : locale === "ar"
          ? `فاضل ${cohort.seatsLeft} من ${cohort.seats} مقعد`
          : `${cohort.seatsLeft} of ${cohort.seats} seats left`;
    return locale === "ar"
      ? `الدفعة شغالة من ${started}. الحصة الجاية ${next}. الدفعة الجاية تبدأ ${nextCohort}. ${seats}.`
      : `The current batch has been running since ${started}. Next class ${next}. The next batch starts ${nextCohort}. ${seats}.`;
  }
  const dates = visibleSessions(input);
  if (dates.length === 0) {
    return null;
  }
  const when = dates.map((date) => formatCairo(date, locale)).join(" · ");
  const head = locale === "ar" ? `المواعيد الجاية: ${when}` : `Next sessions: ${when}`;
  const place = input.attendance;
  if (input.seats == null) {
    return `${head}. ${place}.`;
  }
  const left = Math.max(0, input.seats - (input.seatsTaken ?? 0));
  if (left === 0) {
    return locale === "ar" ? `${head}. ${place}. المقاعد اكتملت.` : `${head}. ${place}. Seats are full.`;
  }
  return locale === "ar"
    ? `${head}. ${place}. فاضل ${left} من ${input.seats} مقعد.`
    : `${head}. ${place}. ${left} of ${input.seats} seats left.`;
}

export function canJoinMeeting(startsAt: Date, now = new Date()): boolean {
  return now.getTime() <= startsAt.getTime() + JOIN_WINDOW_MS;
}

export function meetLink(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:" || url.hostname !== "meet.google.com" || url.href.length > 300) {
      return null;
    }
    return url.href;
  } catch {
    return null;
  }
}

export function phoneValue(value: string): string | null {
  const compact = value.trim().replace(/[\s-]/g, "");
  if (!compact) {
    return null;
  }
  return /^\+?[0-9]{8,15}$/.test(compact) ? compact : null;
}
