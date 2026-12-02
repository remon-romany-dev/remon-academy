"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { CONTACT } from "@/content/contact";
import { CAREER_SEATS, courseOffersCareer } from "@/lib/career";
import { courseAllowsHall, studyMode } from "@/lib/meetings";
import { lessonNeedsSecondInstallment } from "@/lib/installments";
import { sendMail } from "@/lib/mail";
import { getPrisma } from "@/lib/prisma";

function projectUrl(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }
    if (url.href.length > 500) {
      return null;
    }
    return url.href;
  } catch {
    return null;
  }
}

export async function completeLesson(formData: FormData): Promise<void> {
  const session = await auth();
  const lessonId = String(formData.get("lessonId") ?? "");
  const prisma = getPrisma();
  if (!session?.user || !prisma) {
    redirect("/login");
  }
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId }, include: { course: true } });
  if (!lesson) {
    redirect("/#courses");
  }
  if (!lesson.isFree) {
    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: session.user.id, courseId: lesson.courseId } },
    });
    if (enrollment?.status !== "paid" && enrollment?.status !== "partial" && session.user.role !== "admin") {
      redirect(`/checkout/${lesson.course.slug}`);
    }
    if (enrollment?.status === "partial" && session.user.role !== "admin") {
      const total = await prisma.lesson.count({ where: { courseId: lesson.courseId } });
      if (lessonNeedsSecondInstallment(lesson.position, total)) {
        redirect(`/checkout/${lesson.course.slug}?part=2`);
      }
    }
  }
  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: session.user.id, lessonId: lesson.id } },
    create: { userId: session.user.id, lessonId: lesson.id },
    update: {},
  });
  revalidatePath(`/learn/${lesson.course.slug}`);
  revalidatePath("/account");
  revalidatePath(`/account/certificate/${lesson.course.slug}`);
  redirect(`/learn/${lesson.course.slug}?lesson=${lesson.position}`);
}

export async function submitProject(formData: FormData): Promise<void> {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?next=/account");
  }
  const slug = String(formData.get("slug") ?? "");
  const url = projectUrl(String(formData.get("url") ?? ""));
  const note = String(formData.get("note") ?? "").trim().slice(0, 500);
  const prisma = getPrisma();
  if (!prisma || !url) {
    redirect("/account?project=bad");
  }
  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course) {
    redirect("/account");
  }
  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
  });
  if (enrollment?.status !== "paid" && session.user.role !== "admin") {
    redirect(`/checkout/${slug}`);
  }
  await prisma.submission.upsert({
    where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
    create: { userId: session.user.id, courseId: course.id, url, note },
    update: { url, note, reviewed: false },
  });
  revalidatePath("/account");
  revalidatePath(`/account/certificate/${slug}`);
  revalidatePath("/admin");
  redirect("/account?project=1");
}

export async function updateStudyMode(formData: FormData): Promise<void> {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?next=/account");
  }
  const slug = String(formData.get("slug") ?? "");
  const prisma = getPrisma();
  if (!prisma) {
    redirect("/account");
  }
  const enrollment = await prisma.enrollment.findFirst({
    where: { userId: session.user.id, course: { slug } },
    include: { course: true },
  });
  if (!enrollment) {
    redirect("/account");
  }
  const mode = studyMode(String(formData.get("mode") ?? ""), courseAllowsHall(enrollment.course.attendance));
  await prisma.enrollment.update({ where: { id: enrollment.id }, data: { mode } });
  revalidatePath("/account");
  revalidatePath(`/learn/${slug}`);
  revalidatePath(`/admin/courses/${slug}`);
  redirect("/account");
}

export async function reviewSubmission(formData: FormData): Promise<void> {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    redirect("/login?next=/admin");
  }
  const submissionId = String(formData.get("submissionId") ?? "");
  const prisma = getPrisma();
  if (!prisma) {
    redirect("/admin?db=off");
  }
  const row = await prisma.submission.findUnique({ where: { id: submissionId } });
  if (!row) {
    redirect("/admin");
  }
  await prisma.submission.update({ where: { id: row.id }, data: { reviewed: true } });
  revalidatePath("/admin");
  revalidatePath("/account");
  redirect("/admin");
}

export async function grantCareerSeat(formData: FormData): Promise<void> {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    redirect("/login?next=/admin");
  }
  const submissionId = String(formData.get("submissionId") ?? "");
  const prisma = getPrisma();
  if (!prisma) {
    redirect("/admin?db=off");
  }
  const row = await prisma.submission.findUnique({
    where: { id: submissionId },
    include: { user: true, course: { include: { lessons: true } } },
  });
  if (!row) {
    redirect("/admin");
  }
  if (!courseOffersCareer(row.course.slug)) {
    redirect("/admin?career=kids");
  }
  const enrollment = await prisma.enrollment.findFirst({
    where: { userId: row.userId, courseId: row.courseId },
  });
  const done = await prisma.lessonProgress.count({
    where: { userId: row.userId, lesson: { courseId: row.courseId } },
  });
  const total = row.course.lessons.length;
  if (!enrollment || enrollment.status !== "paid" || total === 0 || done < total) {
    redirect("/admin?career=notready");
  }
  if (!row.careerGrantedAt) {
    const taken = await prisma.submission.count({
      where: { courseId: row.courseId, careerGrantedAt: { not: null } },
    });
    if (taken >= CAREER_SEATS) {
      redirect("/admin?career=full");
    }
    await prisma.submission.update({ where: { id: row.id }, data: { careerGrantedAt: new Date() } });
    await sendMail({
      to: row.user.email,
      subject: "مقعد مراجعة الـ CV في أكاديمية ريمون",
      text: `أهلاً ${row.user.name}، مقعدك في مراجعة الـ CV لكورس ${row.course.title} اتأكد. مكالمة واحدة حوالي 45 دقيقة خلال أسبوعين، بنراجع فيها الـ CV والبورتفوليو وفين تقدّم. التعيين قرار الشركة. ابعت على واتساب ${CONTACT.phoneDisplay} عشان نحدد المعاد.`,
    });
  }
  revalidatePath("/admin");
  revalidatePath("/account");
  redirect("/admin?career=ok");
}

export async function revokeCareerSeat(formData: FormData): Promise<void> {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    redirect("/login?next=/admin");
  }
  const submissionId = String(formData.get("submissionId") ?? "");
  const prisma = getPrisma();
  if (!prisma) {
    redirect("/admin?db=off");
  }
  const row = await prisma.submission.findUnique({ where: { id: submissionId } });
  if (!row?.careerGrantedAt) {
    redirect("/admin");
  }
  await prisma.submission.update({ where: { id: row.id }, data: { careerGrantedAt: null } });
  revalidatePath("/admin");
  revalidatePath("/account");
  redirect("/admin");
}
