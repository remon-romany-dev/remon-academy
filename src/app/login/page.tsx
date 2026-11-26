import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { loginAction } from "@/actions/auth";
import { AuthForm } from "@/components/account/auth-form";
import { PageFrame } from "@/components/site/page-frame";
import { safeNextPath } from "@/lib/paths";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const a = messages[await getLocale()].auth;
  return { title: a.login, robots: { index: false, follow: false } };
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; reset?: string }> }) {
  await connection();
  const search = await searchParams;
  const next = safeNextPath(search.next);
  const a = messages[await getLocale()].auth;
  return (
    <PageFrame>
      <p className="mb-3 text-base font-bold text-accent">{a.account}</p>
      <h1 className="font-display text-4xl font-black">{a.loginTitle}</h1>
      <p className="mt-3 text-base leading-7 text-muted">{a.loginBody}</p>
      {search.reset === "1" ? <p className="mt-4 text-sm font-bold text-accent">{a.resetDone}</p> : null}
      <AuthForm action={loginAction} submit={a.login} next={next} labels={a} />
      <p className="mt-6 text-sm text-muted">
        <Link href="/forgot" className="font-bold text-accent">
          {a.forgot}
        </Link>
      </p>
      <p className="mt-3 text-sm text-muted">
        {a.noAccount}{" "}
        <Link href={`/register?next=${encodeURIComponent(next)}`} className="font-bold text-accent">
          {a.registerLink}
        </Link>
      </p>
    </PageFrame>
  );
}
