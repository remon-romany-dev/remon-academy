import type { Metadata } from "next";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { PageFrame } from "@/components/site/page-frame";
import { normalizeCertificateCode } from "@/lib/certificates";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const copy = messages[await getLocale()].verify;
  return {
    title: copy.title,
    description: copy.body,
    alternates: { canonical: "/verify" },
  };
}

async function findCertificateAction(formData: FormData): Promise<void> {
  "use server";
  const code = normalizeCertificateCode(String(formData.get("code") ?? ""));
  if (!code) {
    redirect("/verify?error=1");
  }
  redirect(`/verify/${code}`);
}

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await connection();
  const search = await searchParams;
  const copy = messages[await getLocale()].verify;
  return (
    <PageFrame>
      <p className="text-base font-bold text-accent">{copy.eyebrow}</p>
      <h1 className="font-display mt-3 text-4xl font-black">{copy.title}</h1>
      <p className="mt-4 text-lg leading-8 text-muted">{copy.body}</p>
      <form action={findCertificateAction} className="mt-8 space-y-4">
        <label className="block text-sm font-bold">
          {copy.code}
          <input
            name="code"
            required
            dir="ltr"
            placeholder="RA-XXXXXXXX"
            className="mt-2 w-full rounded-2xl border border-line bg-background px-4 py-3 font-mono text-base"
          />
        </label>
        <button type="submit" className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-bold text-accent-ink">
          {copy.submit}
        </button>
      </form>
      {search.error === "1" ? <p className="mt-4 text-sm font-bold text-red-300">{copy.bad}</p> : null}
    </PageFrame>
  );
}
