import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { changePassword, logoutAction, updateProfile } from "@/actions/auth";
import { submitProject, updateStudyMode } from "@/actions/learning";
import { buttonClass, fieldClass, ghostButtonClass } from "@/components/account/styles";
import { PageFrame } from "@/components/site/page-frame";
import { whatsappLink } from "@/content/contact";
import { courseOffersCareer } from "@/lib/career";
import { requireUser } from "@/lib/guards";
import { CohortBoard } from "@/components/site/cohort-board";
import { instructorFor } from "@/content/instructors";
import type { TrackId } from "@/content/site";
import { canJoinMeeting, courseAllowsHall, courseCohort, formatCairo, meetingKindLabel, studyModeLabel } from "@/lib/meetings";
import { lessonNeedsSecondInstallment } from "@/lib/installments";
import { getPrisma } from "@/lib/prisma";
import { getCatalog } from "@/lib/catalog";
import { getLocale } from "@/i18n/locale";
import { lessonTitle, localizeCourse, personCopy } from "@/i18n/localize";
import { messages } from "@/i18n/messages";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const english = (await getLocale()) === "en";
  return { title: english ? "My account" : "حسابي", robots: { index: false, follow: false } };
}

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; project?: string; password?: string; profile?: string }>;
}) {
  await connection();
  const locale = await getLocale();
  const english = locale === "en";
  const copy = messages[locale];
  const catalog = await getCatalog();
  const titleOf = (slug: string, fallback: string) => {
    const found = catalog.find((course) => course.slug === slug);
    return found ? localizeCourse(found, locale).title : fallback;
  };
  const tx = (arabic: string, text: string) => (english ? text : arabic);
  const session = await requireUser();
  const search = await searchParams;
  const prisma = getPrisma();
  const enrollments = prisma
    ? await prisma.enrollment.findMany({
        where: { userId: session.user.id },
        include: { course: { include: { lessons: { orderBy: { position: "asc" } } } } },
        orderBy: { createdAt: "desc" },
      })
    : [];
  const progress = prisma ? await prisma.lessonProgress.findMany({ where: { userId: session.user.id } }) : [];
  const submissions = prisma ? await prisma.submission.findMany({ where: { userId: session.user.id } }) : [];
  const coursePayments = prisma ? await prisma.payment.findMany({ where: { userId: session.user.id } }) : [];
  const pendingPayments = coursePayments.filter((payment) => payment.status === "pending");
  const profile = prisma ? await prisma.user.findUnique({ where: { id: session.user.id } }) : null;
  const courseIds = enrollments.map((enrollment) => enrollment.course.id);
  const meetings = prisma && courseIds.length > 0
    ? await prisma.classMeeting.findMany({
        where: { courseId: { in: courseIds } },
        include: { attendance: { where: { userId: session.user.id } } },
        orderBy: { startsAt: "asc" },
      })
    : [];
  const done = new Set(progress.map((item) => item.lessonId));
  const submitted = new Map(submissions.map((item) => [item.courseId, item]));
  const referenceByCourse = new Map(pendingPayments.flatMap((payment) => (payment.reference ? [[payment.courseId, payment.reference] as const] : [])));
  const passwordNote = {
    ok: tx("كلمة السر اتغيرت.", "The password changed."),
    short: tx("كلمة السر الجديدة لازم تبقى 8 حروف على الأقل.", "The new password needs at least 8 characters."),
    bad: tx("كلمة السر الحالية غلط.", "The current password is wrong."),
    off: tx("تغيير كلمة السر مش متاح دلوقتي.", "Changing the password is unavailable right now."),
  } as const;
  const passwordKey = search.password;
  const passwordMessage = passwordKey === "ok" || passwordKey === "short" || passwordKey === "bad" || passwordKey === "off" ? passwordNote[passwordKey] : null;
  const profileNote = {
    ok: tx("بياناتك اتسجلت.", "Your details were saved."),
    bad: tx("راجع الاسم والموبايل.", "Check the name and the phone number."),
    off: tx("تعديل البيانات مش متاح دلوقتي.", "Editing details is unavailable right now."),
  } as const;
  const profileKey = search.profile;
  const profileMessage = profileKey === "ok" || profileKey === "bad" || profileKey === "off" ? profileNote[profileKey] : null;
  const displayName = profile?.name ?? session.user.name;
  const nextMeeting = meetings
    .filter((meeting) => {
      const enrollment = enrollments.find((item) => item.course.id === meeting.courseId);
      return (enrollment?.status === "paid" || enrollment?.status === "partial") && enrollment.mode === meeting.kind && canJoinMeeting(meeting.startsAt);
    })
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime())[0];
  const nextCourse = nextMeeting ? enrollments.find((item) => item.course.id === nextMeeting.courseId)?.course : undefined;

  return (
    <PageFrame wide>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-base font-bold text-accent">{tx("حسابي", "My account")}</p>
          <h1 className="font-display text-4xl font-black">{tx("أهلاً", "Hello")} {displayName}</h1>
        </div>
        <form action={logoutAction}>
          <button type="submit" className={ghostButtonClass}>
            {tx("خروج", "Log out")}
          </button>
        </form>
      </div>
      {search.sent === "1" ? (
        <p className="mt-6 rounded-2xl border border-line bg-surface p-4 text-base leading-7">
          {tx("استلمنا طلب التحويل. بعد مراجعة الإيصال الكورس هيتفتح هنا، وهتوصلك رسالة على الإيميل.", "We received the transfer. After the receipt is checked, the course opens here and you get an email.")}
        </p>
      ) : null}
      {search.project === "1" ? (
        <p className="mt-4 rounded-2xl border border-line bg-surface p-4 text-base leading-7">{tx("المشروع اتسجل.", "The project was saved.")}</p>
      ) : null}
      {search.project === "bad" ? (
        <p className="mt-4 text-sm font-bold text-red-300">{tx("حط رابط المشروع كامل، ويبدأ بـ http أو https.", "Enter the full project link, starting with http or https.")}</p>
      ) : null}
      {passwordMessage ? <p className="mt-4 text-sm font-bold text-accent">{passwordMessage}</p> : null}
      {profileMessage ? <p className="mt-4 text-sm font-bold text-accent">{profileMessage}</p> : null}
      {nextMeeting && nextCourse ? (
        <section className="mt-8 rounded-3xl border border-line bg-surface p-6">
          <p className="text-sm font-bold text-accent">{copy.account.next}</p>
          <h2 className="font-display mt-2 text-3xl font-black">{nextMeeting.title}</h2>
          <p className="mt-2 text-base text-muted">
            {titleOf(nextCourse.slug, nextCourse.title)} · {formatCairo(nextMeeting.startsAt, locale)}
            {nextMeeting.place ? ` · ${nextMeeting.place}` : ""}
          </p>
          {nextMeeting.kind === "online" && nextMeeting.meetUrl ? (
            <a href={nextMeeting.meetUrl} target="_blank" rel="noopener noreferrer" className={`${buttonClass} mt-5`}>
              {copy.account.join}
            </a>
          ) : null}
        </section>
      ) : null}
      {session.user.role === "admin" ? (
        <Link href="/admin" className="mt-6 inline-flex font-bold text-accent">
          {tx("لوحة الإدارة", "Admin")}
        </Link>
      ) : null}
      <ul className="mt-8 space-y-4">
        {enrollments.length === 0 ? (
          <li className="rounded-3xl border border-line bg-surface p-6 text-base leading-7 text-muted">
            {tx("لسه مشتركتش في كورس.", "You have not joined a course yet.")}{" "}
            <Link href="/#courses" className="font-bold text-accent">
              {copy.nav.coursesCta}
            </Link>
          </li>
        ) : (
          enrollments.map((enrollment) => {
            const total = enrollment.course.lessons.length;
            const finished = enrollment.course.lessons.filter((lesson) => done.has(lesson.id)).length;
            const percent = total === 0 ? 0 : Math.round((finished / total) * 100);
            const open = enrollment.status === "paid" || enrollment.status === "partial";
            const full = enrollment.status === "paid";
            const project = submitted.get(enrollment.course.id);
            const ready = full && percent === 100 && Boolean(project);
            const secondPending = coursePayments.some((payment) => payment.courseId === enrollment.course.id && payment.part === 2 && payment.status === "pending");
            const listed = catalog.find((course) => course.slug === enrollment.course.slug);
            const cohort = courseCohort({
              slug: enrollment.course.slug,
              track: enrollment.course.track as TrackId,
              hours: enrollment.course.hours,
              modules: total,
              groupStartsAt: enrollment.course.groupStartsAt?.toISOString(),
              seats: enrollment.course.seats ?? undefined,
              seatsTaken: listed?.seatsTaken,
              now: new Date(),
            });
            const teacher = personCopy(instructorFor(enrollment.course.slug, enrollment.course.track as TrackId), locale);
            const storedMeetings = meetings.filter(
              (meeting) => meeting.courseId === enrollment.course.id && meeting.kind === enrollment.mode && canJoinMeeting(meeting.startsAt),
            );
            const scheduled = cohort.sessions.filter((date) => canJoinMeeting(date)).slice(0, 3);
            return (
              <li key={enrollment.id} className="rounded-3xl border border-line bg-surface p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="font-display text-2xl font-black">{titleOf(enrollment.course.slug, enrollment.course.title)}</h2>
                  <span className="rounded-full bg-background px-3 py-1 text-sm font-bold">
                    {full ? tx("مفتوح", "Open") : enrollment.status === "partial" ? tx("القسط 1 من 2 اتدفع", "Installment 1 of 2 is paid") : tx("مستني تأكيد الدفع", "Waiting for payment")}
                  </span>
                </div>
                <p className="mt-3 text-sm text-muted">
                  {studyModeLabel(enrollment.mode, locale)} · {finished} {tx("من", "of")} {total} {tx("دروس", "lessons")} · {percent}%
                </p>
                {enrollment.status === "partial" ? (
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {tx("القسط التاني خلال 30 يوم", "The second payment is due within 30 days")}
                    {enrollment.balanceDueAt ? ` · ${formatCairo(enrollment.balanceDueAt, locale)}` : ""}.{" "}
                    {secondPending ? tx("إيصال القسط التاني مستني المراجعة.", "The second receipt is waiting to be checked.") : null}{" "}
                    <Link href={`/checkout/${enrollment.course.slug}?part=2`} className="font-bold text-accent">
                      {tx("ادفع القسط التاني", "Pay the second installment")}
                    </Link>
                  </p>
                ) : null}
                {!full && referenceByCourse.get(enrollment.course.id) ? (
                  <p className="mt-2 text-sm text-muted" dir="ltr">
                    {tx("رقم العملية", "Reference")}: {referenceByCourse.get(enrollment.course.id)}
                  </p>
                ) : null}
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-background">
                  <div className="h-full bg-accent" style={{ width: `${percent}%` }} />
                </div>
                {open ? (
                  <>
                    <CohortBoard
                      cohort={cohort}
                      locale={locale}
                      attendance={listed ? localizeCourse(listed, locale).attendance : studyModeLabel(enrollment.mode, locale)}
                    />
                    <p className="mt-4 text-sm leading-7 text-muted">
                      <span className="font-bold text-foreground">{copy.cohort.mentorTitle}. </span>
                      {copy.cohort.mentorBody.replace("{name}", teacher.name)}{" "}
                      <a
                        href={whatsappLink(copy.cohort.mentorMessage.replace("{title}", titleOf(enrollment.course.slug, enrollment.course.title)))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-accent"
                      >
                        {copy.cohort.mentorAsk}
                      </a>
                    </p>
                  </>
                ) : null}
                <ul className="mt-4 space-y-1 text-sm">
                  {[...enrollment.course.lessons]
                    .sort((a, b) => a.position - b.position)
                    .map((lesson) => {
                      const mark = progress.find((item) => item.lessonId === lesson.id);
                      return (
                        <li key={lesson.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <span>
                            {lesson.position}. {lessonTitle(enrollment.course.slug, lesson.position, lesson.title, locale)}
                          </span>
                          <span className="text-muted">
                            {enrollment.status === "partial" && lessonNeedsSecondInstallment(lesson.position, total)
                              ? tx("بعد القسط التاني", "After the second payment")
                              : mark
                                ? `${tx("خلّصها", "Done")} ${formatCairo(mark.completedAt, locale)}`
                                : tx("لسه", "Not yet")}
                          </span>
                        </li>
                      );
                    })}
                </ul>
                {courseAllowsHall(enrollment.course.attendance) ? (
                  <form action={updateStudyMode} className="mt-4 flex flex-wrap items-end gap-3">
                    <input type="hidden" name="slug" value={enrollment.course.slug} />
                    <label className="text-sm font-bold">
                      {tx("طريقة الحضور", "How you attend")}
                      <select name="mode" defaultValue={enrollment.mode} className={fieldClass}>
                        <option value="online">{tx("أونلاين", "Online")}</option>
                        <option value="hall">{tx("حضوري", "In the hall")}</option>
                      </select>
                    </label>
                    <button type="submit" className={ghostButtonClass}>
                      {tx("غيّر", "Change")}
                    </button>
                  </form>
                ) : null}
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href={`/learn/${enrollment.course.slug}`} className="font-bold text-accent">
                    {open ? copy.account.syllabus : copy.account.preview}
                  </Link>
                  {ready ? (
                    <Link href={`/account/certificate/${enrollment.course.slug}`} className="font-bold text-accent">
                      {tx("الشهادة", "Certificate")}
                    </Link>
                  ) : null}
                </div>
                {open && storedMeetings.length === 0 ? (
                  <ul className="mt-5 space-y-3">
                    {scheduled.map((date, index) => (
                      <li key={date.toISOString()} className="rounded-2xl border border-line px-4 py-3">
                        <p className="font-bold">
                          {copy.cohort.liveTitle} · {copy.cohort.progress
                            .replace("{current}", String(cohort.sessionNumber + index))
                            .replace("{total}", String(cohort.sessionCount))}
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          {formatCairo(date, locale)} · {studyModeLabel(enrollment.mode, locale)}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {open ? (
                  <ul className="mt-5 space-y-3">
                    {storedMeetings
                      .map((meeting) => {
                        const mark = meeting.attendance[0];
                        const past = meeting.startsAt.getTime() < Date.now();
                        const attendanceLabel = mark
                          ? mark.present
                            ? tx("حاضر", "Present")
                            : tx("غايب", "Absent")
                          : past
                            ? tx("لسه متسجلش", "Not recorded yet")
                            : tx("لسه محصلتش", "Not held yet");
                        return (
                          <li key={meeting.id} className="rounded-2xl border border-line px-4 py-3">
                            <p className="font-bold">{meeting.title}</p>
                            <p className="mt-1 text-sm text-muted">
                              {formatCairo(meeting.startsAt, locale)} · {meetingKindLabel(meeting.kind, locale)} · {attendanceLabel}
                              {meeting.place ? ` · ${meeting.place}` : ""}
                            </p>
                            {meeting.kind === "online" && meeting.meetUrl && canJoinMeeting(meeting.startsAt) ? (
                              <a href={meeting.meetUrl} target="_blank" rel="noopener noreferrer" className={`${buttonClass} mt-3`}>
                                {copy.account.join}
                              </a>
                            ) : null}
                          </li>
                        );
                      })}
                  </ul>
                ) : null}
                {full ? (
                  <form id={`project-${enrollment.course.slug}`} action={submitProject} className="mt-5 space-y-3">
                    <input type="hidden" name="slug" value={enrollment.course.slug} />
                    <p className="text-sm font-bold">{tx("المشروع النهائي", "Final project")}</p>
                    <label className="block text-sm">
                      {tx("رابط المشروع", "Project link")}
                      <input name="url" type="url" required defaultValue={project?.url ?? ""} dir="ltr" placeholder="https://" className={fieldClass} />
                    </label>
                    <label className="block text-sm">
                      {tx("ملاحظة", "Note")}
                      <input name="note" defaultValue={project?.note ?? ""} maxLength={500} className={fieldClass} />
                    </label>
                    <button type="submit" className={buttonClass}>
                      {project ? tx("حدّث التسليم", "Update the submission") : tx("سلّم المشروع", "Submit the project")}
                    </button>
                    {project?.reviewed ? <p className="text-sm text-muted">{tx("التسليم اتراجع.", "The submission was reviewed.")}</p> : null}
                    {project && !project.reviewed ? <p className="text-sm text-muted">{tx("التسليم متسجل ومستني المراجعة.", "The submission is saved and waiting for review.")}</p> : null}
                    {project && percent < 100 ? <p className="text-sm text-muted">{tx("خلّص الدروس عشان الشهادة.", "Finish the lessons to get the certificate.")}</p> : null}
                  </form>
                ) : null}
                {courseOffersCareer(enrollment.course.slug) ? (
                  <div className="mt-5 rounded-2xl border border-line px-4 py-3 text-sm leading-6">
                    <p className="font-bold">{copy.career.cardTitle}</p>
                    <p className="mt-1 text-muted">
                      {project?.careerGrantedAt ? copy.career.granted : ready ? copy.career.pool : copy.career.hint}
                    </p>
                    {project?.careerGrantedAt ? (
                      <a
                        href={whatsappLink(copy.career.whatsapp.replace("{title}", titleOf(enrollment.course.slug, enrollment.course.title)))}
                        className="mt-2 inline-flex font-bold text-accent"
                      >
                        {copy.career.bookCall}
                      </a>
                    ) : null}
                    <Link href="/career" className="mt-2 block font-bold text-accent">
                      {copy.career.cardLink}
                    </Link>
                  </div>
                ) : null}
              </li>
            );
          })
        )}
      </ul>
      <form action={updateProfile} className="mt-10 max-w-md space-y-4 rounded-3xl border border-line bg-surface p-6">
        <h2 className="font-display text-2xl font-black">{tx("بياناتك", "Your details")}</h2>
        <label className="block text-sm font-bold">
          {tx("الاسم", "Name")}
          <input name="name" required defaultValue={displayName ?? ""} className={fieldClass} />
        </label>
        <label className="block text-sm font-bold">
          {tx("الموبايل", "Phone")}
          <input name="phone" defaultValue={profile?.phone ?? ""} dir="ltr" placeholder="01xxxxxxxxx" className={fieldClass} />
        </label>
        <button type="submit" className={buttonClass}>
          {tx("احفظ", "Save")}
        </button>
      </form>
      <form action={changePassword} className="mt-6 max-w-md space-y-4 rounded-3xl border border-line bg-surface p-6">
        <h2 className="font-display text-2xl font-black">{tx("تغيير كلمة السر", "Change password")}</h2>
        <label className="block text-sm font-bold">
          {tx("كلمة السر الحالية", "Current password")}
          <input name="current" type="password" required autoComplete="current-password" dir="ltr" className={fieldClass} />
        </label>
        <label className="block text-sm font-bold">
          {tx("كلمة السر الجديدة", "New password")}
          <input name="password" type="password" required minLength={8} autoComplete="new-password" dir="ltr" className={fieldClass} />
        </label>
        <button type="submit" className={buttonClass}>
          {tx("احفظ", "Save")}
        </button>
      </form>
    </PageFrame>
  );
}
