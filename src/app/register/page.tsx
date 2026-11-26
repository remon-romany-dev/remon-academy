import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { registerAction } from "@/actions/auth";
import { AuthForm } from "@/components/account/auth-form";
import { PageFrame } from "@/components/site/page-frame";
import { safeNextPath } from "@/lib/paths";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const a = messages[await getLocale()].auth;
  return { title: a.registerTitle, robots: { index: false, follow: false } };
}

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  await connection();
  const search = await searchParams;
  const next = safeNextPath(typeof search.next === "string" ? search.next : undefined);
  const a = messages[await getLocale()].auth;
  return (
    <PageFrame>
      <p className="mb-3 text-base font-bold text-accent">{a.account}</p>
      <h1 className="font-display text-4xl font-black">{a.registerTitle}</h1>
      <p className="mt-3 text-base leading-7 text-muted">{a.registerBody}</p>
      <AuthForm action={registerAction} submit={a.create} next={next} includeName labels={a} />
      <p className="mt-6 text-sm text-muted">
        {a.hasAccount}{" "}
        <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-bold text-accent">
          {a.login}
        </Link>
      </p>
    </PageFrame>
  );
}
