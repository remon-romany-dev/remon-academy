import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { connection } from "next/server";
import { claimManualPayment } from "@/actions/payments";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { buttonClass } from "@/components/account/styles";
import { auth } from "@/auth";
import { CONTACT, PAYMENT, whatsappLink } from "@/content/contact";
import { courses, formatEgp, trackById } from "@/content/site";
import { getCourse } from "@/lib/catalog";
import { CohortBoard } from "@/components/site/cohort-board";
import { courseAllowsHall, courseCohort, requestNow } from "@/lib/meetings";
import { lockedInstallmentPlan } from "@/lib/installments";
import { getPrisma } from "@/lib/prisma";
import { getLocale } from "@/i18n/locale";
import { localizeCourse, localizeTrack } from "@/i18n/localize";
import { messages } from "@/i18n/messages";

export const instant = false;

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata(props: PageProps<"/checkout/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const found = await getCourse(slug);
  const locale = await getLocale();
  const course = found ? localizeCourse(found, locale) : undefined;
  const c = messages[locale].checkout;
  return {
    title: course ? `${c.title} ${course.title}` : c.title,
    robots: { index: false, follow: false },
    alternates: { canonical: course ? `/courses/${course.slug}` : "/" },
  };
}

export default async function CheckoutPage(props: PageProps<"/checkout/[slug]">) {
  await connection();
  const { slug } = await props.params;
  const search = await props.searchParams;
  const found = await getCourse(slug);
  if (!found) {
    notFound();
  }
  const locale = await getLocale();
  const m = messages[locale].checkout;
  const allowsHall = courseAllowsHall(found.attendance);
  const course = localizeCourse(found, locale);
  const session = await auth();
  const track = localizeTrack(trackById(course.track), locale);
  const prisma = getPrisma();
  const agreedFirst =
    prisma && session?.user
      ? await prisma.payment.findFirst({
          where: { userId: session.user.id, course: { slug }, part: 1, parts: 2, status: { in: ["pending", "paid"] } },
          orderBy: { createdAt: "asc" },
        })
      : null;
  const plan = lockedInstallmentPlan(course.priceEgp, agreedFirst?.amountEgp);
  const partTwo = search.part === "2" && plan.parts === 2;
  const dueAmount = partTwo ? plan.second : course.priceEgp;
  const price = formatEgp(dueAmount);
  const fill = (template: string, amount: number, part: number, parts: number) =>
    template.replace("{price}", formatEgp(amount)).replace("{title}", course.title).replace("{part}", String(part)).replace("{parts}", String(parts));
  const receiptMessage = partTwo ? fill(m.receiptPart, plan.second, 2, 2) : fill(m.receipt, course.priceEgp, 1, 1);
  const firstReceipt = plan.parts === 2 ? fill(m.receiptPart, plan.first, 1, 2) : "";
  const payNote =
    search.pay === "method"
      ? m.payNote
      : search.pay === "wait"
        ? locale === "en"
          ? "Too many payment attempts. Wait a bit and try again."
          : "محاولات دفع كتير. استنى شوية وجرب تاني."
        : null;
  const cohort = courseCohort({
    slug: course.slug,
    track: course.track,
    hours: course.hours,
    modules: course.modules.length,
    groupStartsAt: course.groupStartsAt,
    seats: course.seats,
    seatsTaken: course.seatsTaken,
    now: await requestNow(),
  });
  const currency = messages[locale].bundles.currency;

  return (
    <>
      <SiteHeader />
      <main className="tc relative isolate overflow-hidden pt-28 pb-20" style={{ "--h": track.hue } as CSSProperties}>
        <div className="hero-bg" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5 md:px-8">
          <Link href={`/courses/${course.slug}`} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-accent">
            ← {m.back}
          </Link>
          <h1 className="font-display mt-3 text-4xl leading-tight font-black sm:text-5xl">{m.title} {course.title}</h1>
          <p className="mt-3 text-lg text-muted">{partTwo ? m.secondIntro : m.intro}</p>
          <CohortBoard cohort={cohort} locale={locale} attendance={course.attendance} />
          {payNote ? <p className="mt-4 rounded-2xl border border-line bg-surface p-4 text-sm">{payNote}</p> : null}

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
            <ol className="space-y-4">
              <li className="rounded-3xl border border-[var(--tc-line)] bg-surface p-6">
                <h2 className="font-display text-2xl font-black">
                  <span className="me-3 text-accent">1</span>{m.stepTransfer}
                </h2>
                <p className="mt-2 text-base leading-7 text-muted">
                  <strong className="text-foreground">{price} {currency}</strong> {m.transferTo}:
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-line p-4">
                    <p className="text-sm font-bold">{m.instapay}</p>
                    <p dir="ltr" className="mt-2 select-all font-mono text-2xl font-black tracking-wide">
                      {PAYMENT.instapayAddress}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line p-4">
                    <p className="text-sm font-bold">{m.vodafone}</p>
                    <p dir="ltr" className="mt-2 select-all font-mono text-2xl font-black tracking-wide">
                      {PAYMENT.vodafoneCashNumber}
                    </p>
                  </div>
                </div>
              </li>
              <li className="rounded-3xl border border-line bg-surface p-6">
                <h2 className="font-display text-2xl font-black">
                  <span className="me-3 text-accent">2</span>{m.stepRecord}
                </h2>
                {session?.user ? (
                  <form action={claimManualPayment} className="mt-4 space-y-3">
                    <input type="hidden" name="slug" value={course.slug} />
                    <input type="hidden" name="part" value={partTwo ? "2" : "1"} />
                    {plan.parts === 2 && !partTwo ? (
                      <fieldset className="space-y-2">
                        <legend className="text-sm font-bold">{m.plan}</legend>
                        <label className="flex items-center gap-2 text-sm font-bold">
                          <input type="radio" name="plan" value="full" defaultChecked />
                          {m.payFull} · {formatEgp(course.priceEgp)} {currency}
                        </label>
                        <label className="flex items-center gap-2 text-sm font-bold">
                          <input type="radio" name="plan" value="split" />
                          {m.paySplit} · {formatEgp(plan.first)} {currency}
                        </label>
                        <p className="text-sm leading-6 text-muted">
                          {m.splitNote.replace("{first}", formatEgp(plan.first)).replace("{second}", formatEgp(plan.second))}
                        </p>
                      </fieldset>
                    ) : (
                      <input type="hidden" name="plan" value={partTwo ? "split" : "full"} />
                    )}
                    <fieldset className="space-y-2">
                      <legend className="text-sm font-bold">{m.attendance}</legend>
                      <label className="flex items-center gap-2 text-sm font-bold">
                        <input type="radio" name="mode" value="online" defaultChecked />
                        {m.online}
                      </label>
                      {allowsHall ? (
                        <label className="flex items-center gap-2 text-sm font-bold">
                          <input type="radio" name="mode" value="hall" />
                          {m.hall}
                        </label>
                      ) : (
                        <p className="text-sm text-muted">{m.onlineOnly}</p>
                      )}
                    </fieldset>
                    <label className="flex items-center gap-2 text-sm font-bold">
                      <input type="radio" name="provider" value="instapay" defaultChecked />
                      {m.paidInstapay}
                    </label>
                    <label className="flex items-center gap-2 text-sm font-bold">
                      <input type="radio" name="provider" value="vodafone" />
                      {m.paidVodafone}
                    </label>
                    <label className="block text-sm font-bold">
                      {m.reference}
                      <input name="reference" maxLength={120} dir="ltr" className="mt-2 w-full rounded-2xl border border-line bg-background px-4 py-3 text-base outline-none focus:border-accent" />
                    </label>
                    <button type="submit" className={buttonClass}>
                      {m.recorded}
                    </button>
                  </form>
                ) : (
                  <p className="mt-3 text-base leading-7 text-muted">
                    <Link href={`/login?next=${encodeURIComponent(`/checkout/${course.slug}`)}`} className="font-bold text-accent">
                      {m.login}
                    </Link>
                    {" · "}
                    <Link href={`/register?next=${encodeURIComponent(`/checkout/${course.slug}`)}`} className="font-bold text-accent">
                      {m.register}
                    </Link>
                    {" "}
                    {m.linkPayment}
                  </p>
                )}
                <a
                  href={whatsappLink(receiptMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-12 items-center rounded-full bg-[#25d366] px-6 font-bold text-white"
                >
                  {m.sendReceipt}
                </a>
                {plan.parts === 2 && !partTwo ? (
                  <a
                    href={whatsappLink(firstReceipt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ms-3 mt-4 inline-flex min-h-12 items-center rounded-full border border-[#25d366] px-6 font-bold text-white"
                  >
                    {m.sendFirst}
                  </a>
                ) : null}
              </li>
              <li className="rounded-3xl border border-line bg-surface p-6">
                <h2 className="font-display text-2xl font-black">
                  <span className="me-3 text-accent">3</span>{m.stepLearn}
                </h2>
                <p className="mt-2 text-base leading-7 text-muted">
                  {m.afterPay} {CONTACT.phoneDisplay}
                </p>
              </li>
            </ol>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-3xl border border-[var(--tc-line)] bg-surface p-6">
                <span className="rounded-full bg-[var(--tc-soft)] px-3 py-1 text-sm font-bold text-[var(--tc)]">{track.title}</span>
                <h2 className="font-display mt-4 text-2xl leading-snug font-black">{course.title}</h2>
                <dl className="mt-5 space-y-3 text-base">
                  <div className="flex justify-between border-b border-line pb-3">
                    <dt className="text-muted">{m.duration}</dt>
                    <dd className="font-bold">{course.hours} {messages[locale].catalog.hours}</dd>
                  </div>
                  <div className="flex justify-between border-b border-line pb-3">
                    <dt className="text-muted">{m.method}</dt>
                    <dd className="font-bold">{course.attendance}</dd>
                  </div>
                  <div className="flex items-end justify-between pt-1">
                    <dt className="text-muted">{m.total}</dt>
                    <dd className="font-display text-3xl font-black">
                      {price} <span className="text-base text-muted">{currency}</span>
                    </dd>
                  </div>
                </dl>
                <p className="mt-5 text-sm leading-6 text-muted">
                  {m.priceNote}{" "}
                  <Link href="/refund" className="text-accent underline">
                    {m.refund}
                  </Link>
                  .
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
