import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { requestPasswordReset } from "@/actions/auth";
import { buttonClass, fieldClass } from "@/components/account/styles";
import { PageFrame } from "@/components/site/page-frame";
import { whatsappLink } from "@/content/contact";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const a = messages[await getLocale()].auth;
  return { title: a.forgotTitle, robots: { index: false, follow: false } };
}

export default async function ForgotPage({ searchParams }: { searchParams: Promise<{ sent?: string; expired?: string }> }) {
  await connection();
  const search = await searchParams;
  const a = messages[await getLocale()].auth;
  const wa = a.whatsapp === "واتساب" ? "أهلاً، محتاج أرجّع كلمة السر بتاعة حسابي على الأكاديمية." : "Hello, I need to reset the password for my academy account.";
  return (
    <PageFrame>
      <p className="mb-3 text-base font-bold text-accent">{a.account}</p>
      <h1 className="font-display text-4xl font-black">{a.forgotTitle}</h1>
      {search.sent === "1" ? (
        <div className="mt-6 space-y-4 text-base leading-7">
          <p>{a.sent}</p>
          <p className="text-muted">{a.sentMissing}</p>
          <a href={whatsappLink(wa)} className="inline-flex min-h-12 items-center rounded-full bg-[#25d366] px-6 font-bold text-white">
            {a.whatsapp}
          </a>
        </div>
      ) : (
        <>
          {search.expired === "1" ? <p className="mt-4 text-sm font-bold text-red-300">{a.expired}</p> : null}
          <p className="mt-3 text-base leading-7 text-muted">{a.forgotHint}</p>
          <form action={requestPasswordReset} className="mt-8 space-y-4">
            <label className="block text-sm font-bold">
              {a.email}
              <input name="email" type="email" required autoComplete="email" dir="ltr" className={fieldClass} />
            </label>
            <button type="submit" className={`${buttonClass} w-full`}>
              {a.sendLink}
            </button>
          </form>
        </>
      )}
      <p className="mt-6 text-sm text-muted">
        <Link href="/login" className="font-bold text-accent">
          {a.backLogin}
        </Link>
      </p>
    </PageFrame>
  );
}
