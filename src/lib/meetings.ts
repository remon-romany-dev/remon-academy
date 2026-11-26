import type { MeetingKind, StudyMode } from "@prisma/client";
import { connection } from "next/server";
import type { TrackId } from "@/content/site";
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
  const date = new Date(`${value}:00+02:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function cairoInputValue(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}T${part("hour")}:${part("minute")}`;
}

export function formatCairo(date: Date, locale: Locale = "ar"): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
    timeZone: "Africa/Cairo",
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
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

function cairoDay(date: Date): { year: number; month: number; day: number; weekday: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value ?? "";
  return {
    year: Number(part("year")),
    month: Number(part("month")),
    day: Number(part("day")),
    weekday: WEEKDAY[part("weekday")] ?? 0,
  };
}

function atCairo(year: number, month: number, day: number, hour: number, minute: number): Date {
  const pad = (value: number) => String(value).padStart(2, "0");
  return new Date(`${year}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}:00+02:00`);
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

export function groupSentence(input: {
  track: TrackId;
  groupStartsAt?: string;
  attendance: string;
  seats?: number;
  seatsTaken?: number;
  now: Date;
  locale?: Locale;
}): string | null {
  const locale = input.locale ?? "ar";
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
