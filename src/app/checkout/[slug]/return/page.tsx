import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { PageFrame } from "@/components/site/page-frame";
import { applyPaymobResult } from "@/lib/fulfill";
import { getPrisma } from "@/lib/prisma";
import { getLocale } from "@/i18n/locale";
import { auth } from "@/auth";
import { accountIsAdmin } from "@/lib/guards";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const english = (await getLocale()) === "en";
  return { title: english ? "Payment result" : "نتيجة الدفع", robots: { index: false, follow: false } };
}

export default async function PaymentReturnPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  const { slug } = await params;
  const search = await searchParams;
  const locale = await getLocale();
  const english = locale === "en";
  const paymentId = typeof search.payment === "string" ? search.payment : "";
  const hmac = typeof search.hmac === "string" ? search.hmac : "";
  const prisma = getPrisma();
  if (prisma && paymentId && hmac) {
    const obj = Object.fromEntries(Object.entries(search).flatMap(([key, value]) => (typeof value === "string" ? [[key, value]] : [])));
    await applyPaymobResult(paymentId, hmac, obj);
  }
  const session = await auth();
  const payment = prisma && paymentId ? await prisma.payment.findUnique({ where: { id: paymentId } }) : null;
  const ownsPayment = Boolean(
    payment && session?.user && (payment.userId === session.user.id || (await accountIsAdmin(session.user.id))),
  );
  const paid = ownsPayment && payment?.status === "paid";

  return (
    <PageFrame>
      <h1 className="font-display text-4xl font-black">{paid ? (english ? "Payment confirmed" : "الدفع اتأكد") : english ? "We are checking the payment" : "بنراجع الدفع"}</h1>
      <p className="mt-4 text-base leading-7 text-muted">
        {paid
          ? english
            ? "The course is open in your account."
            : "الكورس اتفتح في حسابك."
          : english
            ? "If you transferred with InstaPay or Vodafone Cash, the course opens after the receipt is checked."
            : "لو حوّلت بإنستا باي أو فودافون كاش، هنفتح الكورس بعد مراجعة الإيصال."}
      </p>
      <Link href={paid ? "/account" : `/courses/${slug}`} className="mt-8 inline-flex font-bold text-accent">
        {paid ? (english ? "Go to my account" : "روح لحسابي") : english ? "Back to the course" : "رجوع للكورس"}
      </Link>
    </PageFrame>
  );
}
