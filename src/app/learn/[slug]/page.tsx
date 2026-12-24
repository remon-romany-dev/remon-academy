import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { completeLesson } from "@/actions/learning";
import { buttonClass } from "@/components/account/styles";
import { LessonPlayer } from "@/components/lesson/player";
import { PageFrame } from "@/components/site/page-frame";
import { bunnyEmbedUrl, getCourse, getCourseRecord } from "@/lib/catalog";
import { CohortBoard } from "@/components/site/cohort-board";
import { whatsappLink } from "@/content/contact";
import { instructorFor } from "@/content/instructors";
import type { TrackId } from "@/content/site";
import { canJoinMeeting, courseCohort, formatCairo } from "@/lib/meetings";
import { lessonNeedsSecondInstallment } from "@/lib/installments";
import { getLocale } from "@/i18n/locale";
import { lessonTitle, localizeCourse, personCopy } from "@/i18n/localize";
import { messages } from "@/i18n/messages";
import { auth } from "@/auth";
import { accountIsAdmin } from "@/lib/guards";
import { getPrisma } from "@/lib/prisma";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const english = (await getLocale()) === "en";
  return { title: english ? "Lesson" : "الدرس", robots: { index: false, follow: false } };
}

type LessonView = {
  id: string;
  position: number;
  title: string;
  isFree: boolean;
  bunnyVideoId: string | null;
};

export default async function LearnPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lesson?: string }>;
}) {
  await connection();
  const locale = await getLocale();
  const copy = messages[locale];
  const { slug } = await params;
  const search = await searchParams;
  const requested = Number(typeof search.lesson === "string" ? search.lesson : "1");
  const record = await getCourseRecord(slug);
  const session = await auth();
  const prisma = getPrisma();
  let title = "";
  let lessons: LessonView[] = [];
  let access: "full" | "partial" | "none" = "none";
  let study: "online" | "hall" = "online";
  let track: TrackId = "programming";
  let hours = 12;
  let attendance = "";
  let groupStartsAt: string | undefined;
  let seats: number | undefined;

  if (record) {
    if (!record.published && session?.user?.role !== "admin") {
      notFound();
    }
    title = record.title;
    track = record.track as TrackId;
    hours = record.hours;
    attendance = record.attendance;
    groupStartsAt = record.groupStartsAt?.toISOString();
    seats = record.seats ?? undefined;
    lessons = record.lessons.map((lesson) => ({
      id: lesson.id,
      position: lesson.position,
      title: lesson.title,
      isFree: lesson.isFree,
      bunnyVideoId: lesson.bunnyVideoId,
    }));
    if (session?.user && prisma) {
      const enrollment = await prisma.enrollment.findUnique({
        where: { userId_courseId: { userId: session.user.id, courseId: record.id } },
      });
      access = enrollment?.status === "paid" ? "full" : enrollment?.status === "partial" ? "partial" : "none";
      study = enrollment?.mode ?? "online";
    }
  } else {
    const course = await getCourse(slug);
    if (!course) {
      notFound();
    }
    title = course.title;
    track = course.track;
    hours = course.hours;
    attendance = course.attendance;
    groupStartsAt = course.groupStartsAt;
    seats = course.seats;
    lessons = course.modules.map((moduleTitle, index) => ({
      id: `${course.slug}-${index + 1}`,
      position: index + 1,
      title: moduleTitle,
      isFree: index === 0,
      bunnyVideoId: null,
    }));
  }

  const catalogCourse = await getCourse(slug);
  if (catalogCourse) {
    const localized = localizeCourse(catalogCourse, locale);
    title = localized.title;
    attendance = localized.attendance;
    seats = catalogCourse.seats;
  } else if (locale === "en") {
    attendance = attendance.includes("حضور") ? "Online or in the hall" : "Online";
  }
  const now = new Date();
  const cohort = courseCohort({
    slug,
    track,
    hours,
    modules: lessons.length,
    groupStartsAt,
    seats,
    seatsTaken: catalogCourse?.seatsTaken,
    now,
  });
  const teacher = personCopy(instructorFor(slug, track), locale);
  const current = lessons.find((lesson) => lesson.position === requested) ?? lessons[0];
  if (!current) {
    notFound();
  }
  const admin = await accountIsAdmin(session?.user?.id);
  const tailLocked = access === "partial" && lessonNeedsSecondInstallment(current.position, lessons.length);
  const locked = (!current.isFree && access === "none" && !admin) || (tailLocked && !admin);
  const finishedIds = new Set<string>();
  if (session?.user && prisma && record) {
    const rows = await prisma.lessonProgress.findMany({
      where: { userId: session.user.id, lessonId: { in: record.lessons.map((lesson) => lesson.id) } },
      select: { lessonId: true },
    });
    for (const row of rows) {
      finishedIds.add(row.lessonId);
    }
  }
  const completed = finishedIds.has(current.id);
  const nextMeeting = record && prisma && session?.user && (access !== "none" || admin)
    ? await prisma.classMeeting.findFirst({
        where: {
          courseId: record.id,
          kind: study,
          startsAt: { gte: new Date(now.getTime() - 2 * 60 * 60 * 1000) },
        },
        orderBy: { startsAt: "asc" },
      })
    : null;

  return (
    <PageFrame wide>
      <p className="mb-3 text-sm text-muted">
        <Link href={`/courses/${slug}`} className="hover:text-accent">
          {title}
        </Link>
      </p>
      <h1 className="font-display text-4xl font-black">{locked ? copy.learn.locked : lessonTitle(slug, current.position, current.title, locale)}</h1>
      <CohortBoard cohort={cohort} locale={locale} attendance={attendance} />
      <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <ol className="space-y-2">
          {lessons.map((lesson) => {
            const lessonLocked = (!lesson.isFree && access === "none" && !admin) || (access === "partial" && lessonNeedsSecondInstallment(lesson.position, lessons.length) && !admin);
            return (
              <li key={lesson.id}>
                <Link
                  href={`/learn/${slug}?lesson=${lesson.position}`}
                  className={`flex min-h-12 items-center justify-between rounded-2xl border px-4 text-sm ${
                    lesson.position === current.position ? "border-accent text-foreground" : "border-line text-muted"
                  }`}
                >
                  <span>
                    {lesson.position}. {lessonTitle(slug, lesson.position, lesson.title, locale)}
                  </span>
                  <span>
                    {lessonLocked ? (access === "partial" ? copy.learn.paySecond : copy.learn.afterPay) : finishedIds.has(lesson.id) ? copy.learn.finished : copy.learn.open}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
        <div>
          {locked ? (
            <div className="rounded-3xl border border-line bg-surface p-6">
              <p className="text-base leading-7 text-muted">{tailLocked ? copy.learn.tail : copy.learn.lockedBody}</p>
              <Link href={tailLocked ? `/checkout/${slug}?part=2` : `/checkout/${slug}`} className={`${buttonClass} mt-5`}>
                {tailLocked ? copy.learn.paySecond : copy.learn.subscribe}
              </Link>
            </div>
          ) : (
            <>
              {nextMeeting ? (
                <div className="mb-4 rounded-3xl border border-line bg-surface p-5">
                  <p className="font-bold">{nextMeeting.title}</p>
                  <p className="mt-1 text-sm text-muted">
                    {formatCairo(nextMeeting.startsAt, locale)}
                    {nextMeeting.place ? ` · ${nextMeeting.place}` : ""}
                  </p>
                  {nextMeeting.meetUrl && canJoinMeeting(nextMeeting.startsAt) ? (
                    <a href={nextMeeting.meetUrl} target="_blank" rel="noopener noreferrer" className={`${buttonClass} mt-4`}>
                      {copy.learn.join}
                    </a>
                  ) : null}
                </div>
              ) : null}
              <LessonPlayer
                title={lessonTitle(slug, current.position, current.title, locale)}
                embedUrl={bunnyEmbedUrl(current.bunnyVideoId)}
                empty={copy.player}
                live={{
                  label: copy.cohort.liveTitle,
                  body: copy.cohort.liveBody.replace("{when}", formatCairo(cohort.nextSession, locale)),
                  recording: copy.cohort.recording,
                }}
              />
              <div className="mt-4 rounded-3xl border border-line bg-surface p-5">
                <p className="font-bold">{copy.cohort.mentorTitle}</p>
                <p className="mt-2 text-sm leading-7 text-muted">{copy.cohort.mentorBody.replace("{name}", teacher.name)}</p>
                <a
                  href={whatsappLink(copy.cohort.mentorMessage.replace("{title}", title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonClass} mt-4`}
                >
                  {copy.cohort.mentorAsk}
                </a>
              </div>
              {session?.user && !current.id.startsWith(`${slug}-`) ? (
                <form action={completeLesson} className="mt-5">
                  <input type="hidden" name="lessonId" value={current.id} />
                  <button type="submit" className={buttonClass} disabled={completed}>
                    {completed ? copy.learn.done : copy.learn.markDone}
                  </button>
                </form>
              ) : (
                <p className="mt-5 text-sm text-muted">
                  <Link href={`/login?next=${encodeURIComponent(`/learn/${slug}?lesson=${current.position}`)}`} className="font-bold text-accent">
                    {copy.learn.login}
                  </Link>{" "}
                  {copy.learn.progress}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </PageFrame>
  );
}
