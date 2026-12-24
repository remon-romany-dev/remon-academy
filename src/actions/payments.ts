"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SITE_NAME } from "@/content/site";
import { courseAllowsHall, formatCairo, studyMode, studyModeLabel } from "@/lib/meetings";
import { INSTALLMENT_DAYS, installmentPlan, lockedInstallmentPlan } from "@/lib/installments";
import { requireAdmin } from "@/lib/guards";
import { sendMail } from "@/lib/mail";
import { notifyOwner } from "@/lib/notify";
import { getPrisma } from "@/lib/prisma";
import { paymobConfigured } from "@/lib/paymob";
import { safeNextPath } from "@/lib/paths";
import { allowAttempt, clientIp } from "@/lib/rate-limit";

function manualProvider(value: string): "instapay" | "vodafone" | null {
  switch (value) {
    case "instapay":
    case "vodafone":
      return value;
    default:
      return null;
  }
}

function manualProviderLabel(provider: "instapay" | "vodafone"): string {
  switch (provider) {
    case "instapay":
      return "إنستا باي";
    case "vodafone":
      return "فودافون كاش";
    default: {
      const neverProvider: never = provider;
      return neverProvider;
    }
  }
}

export async function claimManualPayment(formData: FormData): Promise<void> {
  const session = await auth();
  const slug = String(formData.get("slug") ?? "");
  if (!/^[a-z0-9-]{2,80}$/.test(slug)) {
    redirect("/#courses");
  }
  if (!session?.user) {
    redirect(`/login?next=${encodeURIComponent(safeNextPath(`/checkout/${slug}`, "/"))}`);
  }
  const provider = manualProvider(String(formData.get("provider") ?? ""));
  const reference = String(formData.get("reference") ?? "").trim().slice(0, 120);
  if (!provider) {
    redirect(`/checkout/${slug}?pay=method`);
  }
  const prisma = getPrisma();
  if (!prisma) {
    redirect(`/checkout/${slug}?pay=off`);
  }
  const ip = clientIp(await headers());
  if (!allowAttempt(`claim:${session.user.id}:${ip}`, 6, 15 * 60_000)) {
    redirect(`/checkout/${slug}?pay=wait`);
  }
  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course || !course.published) {
    redirect("/#courses");
  }
  const plan = installmentPlan(course.priceEgp);
  const requestedPart = String(formData.get("part") ?? "1") === "2" ? 2 : 1;
  const wantsSplit = String(formData.get("plan") ?? "full") === "split" && plan.parts === 2;
  const part = requestedPart === 2 && plan.parts === 2 ? 2 : 1;
  const parts = part === 2 || wantsSplit ? 2 : 1;
  if (part === 2) {
    const first = await prisma.payment.findFirst({
      where: { userId: session.user.id, courseId: course.id, part: 1, parts: 2, status: { in: ["pending", "paid"] } },
    });
    if (!first) {
      redirect(`/checkout/${slug}`);
    }
  }
  let amountEgp = parts === 2 ? (part === 1 ? plan.first : plan.second) : course.priceEgp;
  if (part === 2) {
    const agreed = await prisma.payment.findFirst({
      where: { userId: session.user.id, courseId: course.id, part: 1, parts: 2, status: { in: ["pending", "paid"] } },
      orderBy: { createdAt: "asc" },
    });
    if (agreed) {
      amountEgp = lockedInstallmentPlan(course.priceEgp, agreed.amountEgp).second;
    }
  }
  const pending = await prisma.payment.findFirst({
    where: { userId: session.user.id, courseId: course.id, part, status: "pending" },
  });
  if (!pending) {
    await prisma.payment.create({
      data: {
        userId: session.user.id,
        courseId: course.id,
        provider,
        amountEgp,
        part,
        parts,
        status: "pending",
        reference: reference || null,
      },
    });
  } else if (reference || pending.amountEgp !== amountEgp || pending.parts !== parts) {
    await prisma.payment.update({
      where: { id: pending.id },
      data: { reference: reference || pending.reference, amountEgp, parts, provider },
    });
  }
  const mode = studyMode(String(formData.get("mode") ?? ""), courseAllowsHall(course.attendance));
  await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
    create: { userId: session.user.id, courseId: course.id, status: "pending", mode },
    update: { mode },
  });
  const student = await prisma.user.findUnique({ where: { id: session.user.id } });
  const origin = process.env["AUTH_URL"] ?? "https://courses.remonromany.com";
  const providerName = manualProviderLabel(provider);
  await notifyOwner(
    `طلب شراء — ${course.title}`,
    [
      "طالب سجّل تحويل.",
      `الاسم: ${student?.name ?? session.user.name ?? ""}`,
      `الإيميل: ${student?.email ?? session.user.email ?? ""}`,
      `الموبايل: ${student?.phone || "مش متسجل"}`,
      `الكورس: ${course.title}`,
      `المبلغ: ${amountEgp.toLocaleString("en-US")} جنيه`,
      parts === 2 ? `القسط: ${part} من ${parts}` : "الخطة: دفعة واحدة",
      `الدفع: ${providerName}`,
      `الحضور: ${studyModeLabel(mode)}`,
      `رقم العملية: ${reference || "مش متسجل"}`,
      `المراجعة: ${origin}/admin`,
    ].join("\n"),
  );
  const studentEmail = student?.email ?? session.user.email;
  if (studentEmail) {
    await sendMail({
      to: studentEmail,
      subject: `استلمنا طلب الاشتراك — ${course.title}`,
      text: `أهلاً ${student?.name ?? session.user.name ?? ""}\nاستلمنا طلب تحويل كورس ${course.title} بمبلغ ${amountEgp.toLocaleString("en-US")} جنيه${parts === 2 ? `، القسط ${part} من ${parts}` : ""}.\nبعد مراجعة الإيصال هتلاقي التحديث في حسابك:\n${origin}/account\n${SITE_NAME}`,
    });
  }
  redirect("/account?sent=1");
}

export async function startPaymob(formData: FormData): Promise<void> {
  const session = await auth();
  const slug = String(formData.get("slug") ?? "");
  if (!/^[a-z0-9-]{2,80}$/.test(slug)) {
    redirect("/#courses");
  }
  if (!session?.user) {
    redirect(`/login?next=${encodeURIComponent(`/checkout/${slug}`)}`);
  }
  if (!paymobConfigured()) {
    redirect(`/checkout/${slug}?pay=off`);
  }
  const payIp = clientIp(await headers());
  if (!allowAttempt(`paymob:${session.user.id}:${payIp}`, 6, 15 * 60_000)) {
    redirect(`/checkout/${slug}?pay=wait`);
  }
  const prisma = getPrisma();
  if (!prisma) {
    redirect(`/checkout/${slug}?pay=off`);
  }
  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course) {
    redirect("/#courses");
  }
  const payment = await prisma.payment.create({
    data: {
      userId: session.user.id,
      courseId: course.id,
      provider: "paymob",
      amountEgp: course.priceEgp,
      status: "pending",
    },
  });
  const amount = course.priceEgp * 100;
  const [firstName, ...rest] = (session.user.name ?? "Student").split(" ");
  const origin = process.env.AUTH_URL ?? "https://courses.remonromany.com";
  const response = await fetch("https://accept.paymob.com/v1/intention/", {
    method: "POST",
    headers: {
      Authorization: `Token ${process.env.PAYMOB_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount,
      currency: "EGP",
      payment_methods: [Number(process.env.PAYMOB_INTEGRATION_ID)],
      special_reference: payment.id,
      notification_url: `${origin}/api/paymob/webhook`,
      redirection_url: `${origin}/checkout/${slug}/return?payment=${payment.id}`,
      items: [{ name: course.title, amount, description: course.slug, quantity: 1 }],
      billing_data: {
        apartment: "NA",
        first_name: firstName || "Student",
        last_name: rest.join(" ") || "Academy",
        street: "NA",
        building: "NA",
        phone_number: "+201000000000",
        city: "Cairo",
        country: "EG",
        email: session.user.email ?? "student@remonromany.com",
        floor: "NA",
        state: "Cairo",
      },
    }),
  });
  if (!response.ok) {
    await prisma.payment.update({ where: { id: payment.id }, data: { status: "failed" } });
    redirect(`/checkout/${slug}?pay=fail`);
  }
  const body = (await response.json()) as { client_secret?: string };
  if (!body.client_secret) {
    await prisma.payment.update({ where: { id: payment.id }, data: { status: "failed" } });
    redirect(`/checkout/${slug}?pay=fail`);
  }
  redirect(
    `https://accept.paymob.com/unifiedcheckout/?publicKey=${encodeURIComponent(process.env.PAYMOB_PUBLIC_KEY ?? "")}&clientSecret=${encodeURIComponent(body.client_secret)}`,
  );
}

export async function confirmManualPayment(formData: FormData): Promise<void> {
  await requireAdmin();
  const prisma = getPrisma();
  if (!prisma) {
    redirect("/admin");
  }
  const paymentId = String(formData.get("paymentId") ?? "");
  const decision = String(formData.get("decision") ?? "");
  const payment = await prisma.payment.findUnique({ where: { id: paymentId } });
  if (!payment) {
    redirect("/admin");
  }
  if (decision === "paid") {
    await prisma.payment.update({ where: { id: payment.id }, data: { status: "paid" } });
    const paidRows = await prisma.payment.findMany({
      where: { userId: payment.userId, courseId: payment.courseId, status: "paid" },
    });
    const parts = Math.max(payment.parts, ...paidRows.map((row) => row.parts));
    const paidParts = new Set(paidRows.map((row) => row.part));
    const fullyPaid = parts < 2 || (paidParts.has(1) && paidParts.has(2));
    const firstPaid = paidParts.has(1);
    const existing = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: payment.userId, courseId: payment.courseId } },
    });
    const due = new Date(Date.now() + INSTALLMENT_DAYS * 24 * 60 * 60 * 1000);
    if (fullyPaid) {
      await prisma.enrollment.upsert({
        where: { userId_courseId: { userId: payment.userId, courseId: payment.courseId } },
        create: { userId: payment.userId, courseId: payment.courseId, status: "paid", balanceDueAt: null },
        update: { status: "paid", balanceDueAt: null },
      });
    } else if (firstPaid) {
      await prisma.enrollment.upsert({
        where: { userId_courseId: { userId: payment.userId, courseId: payment.courseId } },
        create: { userId: payment.userId, courseId: payment.courseId, status: "partial", balanceDueAt: due },
        update: { status: "partial", balanceDueAt: existing?.balanceDueAt ?? due },
      });
    }
    const paid = await prisma.payment.findUnique({ where: { id: payment.id }, include: { user: true, course: true } });
    if (paid) {
      const origin = process.env["AUTH_URL"] ?? "https://courses.remonromany.com";
      const firstPayment = await prisma.payment.findFirst({
        where: { userId: paid.userId, courseId: paid.courseId, part: 1, parts: 2, status: { in: ["pending", "paid"] } },
        orderBy: { createdAt: "asc" },
      });
      const plan = lockedInstallmentPlan(paid.course.priceEgp, firstPayment?.amountEgp);
      const opened = fullyPaid
        ? `كورس ${paid.course.title} اتفتح كامل في حسابك، والشهادة متاحة بعد المنهج والمشروع:\n${origin}/learn/${paid.course.slug}`
        : firstPaid
          ? `القسط الأول اتأكد، وكورس ${paid.course.title} اتفتح. القسط التاني ${plan.second.toLocaleString("en-US")} جنيه خلال ${INSTALLMENT_DAYS} يوم، قبل ${formatCairo(existing?.balanceDueAt ?? due, "ar")}. الشهادة وآخر الدروس يتفتحوا بعد القسط التاني:\n${origin}/account`
          : `القسط التاني اتسجل. الكورس يكمل لما القسط الأول يتأكد كمان:\n${origin}/account`;
      await sendMail({
        to: paid.user.email,
        subject: fullyPaid ? `الكورس اتفتح — ${paid.course.title}` : `تحديث القسط — ${paid.course.title}`,
        text: `أهلاً ${paid.user.name}\nراجعنا التحويل.\n${opened}\n${SITE_NAME}`,
      });
    }
  } else if (decision === "failed") {
    await prisma.payment.update({ where: { id: payment.id }, data: { status: "failed" } });
  }
  revalidatePath("/admin");
  revalidatePath("/account");
  redirect("/admin");
}
