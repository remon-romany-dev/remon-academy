import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { resetPassword } from "@/actions/auth";
import { buttonClass, fieldClass } from "@/components/account/styles";
import { PageFrame } from "@/components/site/page-frame";
import { getPrisma } from "@/lib/prisma";
import { hashToken } from "@/lib/tokens";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const english = (await getLocale()) === "en";
  return { title: english ? "New password" : "كلمة سر جديدة", robots: { index: false, follow: false } };
}

export default async function ResetPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  await connection();
  const { token } = await params;
  const search = await searchParams;
  const locale = await getLocale();
  const english = locale === "en";
  const a = messages[locale].auth;
  const prisma = getPrisma();
  const reset = prisma ? await prisma.passwordReset.findUnique({ where: { tokenHash: hashToken(token) } }) : null;
  const valid = Boolean(reset && !reset.usedAt && reset.expiresAt.getTime() >= Date.now());

  return (
    <PageFrame>
      <p className="mb-3 text-base font-bold text-accent">{a.account}</p>
      <h1 className="font-display text-4xl font-black">{english ? "New password" : "كلمة سر جديدة"}</h1>
      {valid ? (
        <form action={resetPassword} className="mt-8 space-y-4">
          <input type="hidden" name="token" value={token} />
          {search.error === "1" ? (
            <p className="text-sm font-bold text-red-300">{english ? "The password needs at least 8 characters." : "كلمة السر لازم تبقى 8 حروف على الأقل."}</p>
          ) : null}
          <label className="block text-sm font-bold">
            {english ? "New password" : "كلمة السر الجديدة"}
            <input name="password" type="password" required minLength={8} autoComplete="new-password" dir="ltr" className={fieldClass} />
          </label>
          <button type="submit" className={`${buttonClass} w-full`}>
            {english ? "Save the password" : "احفظ كلمة السر"}
          </button>
        </form>
      ) : (
        <p className="mt-6 text-base leading-7 text-muted">
          {english ? "That link expired or was already used." : "الرابط خلّص أو اتستخدم."}{" "}
          <Link href="/forgot" className="font-bold text-accent">
            {english ? "Ask for a new link" : "اطلب رابط جديد"}
          </Link>
        </p>
      )}
    </PageFrame>
  );
}
