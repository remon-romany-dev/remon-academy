"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { AuthError } from "next-auth";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { auth, signIn, signOut } from "@/auth";
import { requireAdmin } from "@/lib/guards";
import { allowAttempt, clientIp } from "@/lib/rate-limit";
import { CONTACT } from "@/content/contact";
import { SITE_NAME } from "@/content/site";
import { sendMail } from "@/lib/mail";
import { safeNextPath } from "@/lib/paths";
import { getPrisma } from "@/lib/prisma";
import { phoneValue } from "@/lib/meetings";
import { hashToken, newToken } from "@/lib/tokens";
import { getLocale } from "@/i18n/locale";

async function say(arabic: string, english: string): Promise<string> {
  return (await getLocale()) === "en" ? english : arabic;
}

export type AuthState = { error: string } | null;

function isRedirect(error: unknown): boolean {
  return typeof error === "object" && error !== null && "digest" in error && String((error as { digest: unknown }).digest).startsWith("NEXT_REDIRECT");
}

export async function loginAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "")
    .toLowerCase()
    .trim();
  const password = String(formData.get("password") ?? "");
  const next = safeNextPath(String(formData.get("next") ?? ""));
  const ip = clientIp(await headers());
  if (!allowAttempt(`login:${ip}`, 8, 15 * 60_000) || !allowAttempt(`login-email:${email || ip}`, 6, 15 * 60_000)) {
    return { error: await say("محاولات كتير. استنى شوية وجرب تاني.", "Too many attempts. Wait a bit and try again.") };
  }
  try {
    await signIn("credentials", { email, password, redirectTo: next });
  } catch (error) {
    if (isRedirect(error)) {
      throw error;
    }
    if (error instanceof AuthError) {
      return { error: await say("الإيميل أو كلمة السر غلط.", "The email or password is wrong.") };
    }
    throw error;
  }
  return null;
}

export async function registerAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "")
    .toLowerCase()
    .trim();
  const password = String(formData.get("password") ?? "");
  const next = safeNextPath(String(formData.get("next") ?? ""));
  if (name.length < 2 || name.length > 120) {
    return { error: await say("اكتب اسمك.", "Enter your name.") };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: await say("الإيميل مش مظبوط.", "That email is not valid.") };
  }
  if (password.length < 8 || password.length > 72) {
    return { error: await say("كلمة السر لازم تبقى 8 حروف على الأقل.", "The password needs at least 8 characters.") };
  }
  const ip = clientIp(await headers());
  if (!allowAttempt(`register:${ip}`, 5, 60 * 60_000)) {
    return { error: await say("محاولات كتير. استنى شوية وجرب تاني.", "Too many attempts. Wait a bit and try again.") };
  }
  const prisma = getPrisma();
  if (!prisma) {
    return { error: await say("التسجيل مش متاح دلوقتي. كلمنا على واتساب.", "Sign-up is unavailable right now. Message us on WhatsApp.") };
  }
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: await say("الإيميل ده متسجل قبل كده. ادخل على حسابك.", "That email is already registered. Log in.") };
  }
  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.create({ data: { name, email, passwordHash, role: "student" } });
  try {
    await signIn("credentials", { email, password, redirectTo: next });
  } catch (error) {
    if (isRedirect(error)) {
      throw error;
    }
    throw error;
  }
  return null;
}

export async function logoutAction(): Promise<void> {
  await signOut({ redirectTo: "/" });
}

function validPassword(password: string): boolean {
  return password.length >= 8 && password.length <= 72;
}

export async function requestPasswordReset(formData: FormData): Promise<void> {
  const email = String(formData.get("email") ?? "")
    .toLowerCase()
    .trim();
  const ip = clientIp(await headers());
  const prisma = getPrisma();
  if (allowAttempt(`reset:${ip}`, 5, 60 * 60_000) && prisma && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    const user = await prisma.user.findUnique({ where: { email } });
    const recent = user
      ? await prisma.passwordReset.findFirst({
          where: { userId: user.id, createdAt: { gt: new Date(Date.now() - 60_000) } },
        })
      : null;
    if (user && !recent) {
      const token = newToken();
      const expiresAt = new Date(Date.now() + 30 * 60_000);
      await prisma.passwordReset.deleteMany({ where: { userId: user.id, usedAt: null } });
      await prisma.passwordReset.create({ data: { userId: user.id, tokenHash: hashToken(token), expiresAt } });
      const origin = process.env["AUTH_URL"] ?? "https://courses.remonromany.com";
      const english = (await getLocale()) === "en";
      await sendMail({
        to: user.email,
        subject: english ? `Reset your password — Remon Academy` : `تغيير كلمة السر — ${SITE_NAME}`,
        text: english
          ? `Hello ${user.name}\nReset your password from this link within 30 minutes:\n${origin}/reset/${token}\nIf you did not ask for this, ignore the message.\nRemon Academy`
          : `أهلاً ${user.name}\nغيّر كلمة السر من الرابط ده خلال 30 دقيقة:\n${origin}/reset/${token}\nلو مش إنت اللي طلبت التغيير، سيب الرسالة دي.\n${SITE_NAME}`,
      });
    }
  }
  redirect("/forgot?sent=1");
}

export async function resetPassword(formData: FormData): Promise<void> {
  const token = String(formData.get("token") ?? "");
  const password = String(formData.get("password") ?? "");
  const ip = clientIp(await headers());
  if (!allowAttempt(`reset-submit:${ip}`, 8, 15 * 60_000)) {
    redirect("/forgot?expired=1");
  }
  if (!validPassword(password) || token.length < 20) {
    redirect(`/reset/${encodeURIComponent(token)}?error=1`);
  }
  const prisma = getPrisma();
  if (!prisma) {
    redirect("/forgot?sent=1");
  }
  const reset = await prisma.passwordReset.findUnique({ where: { tokenHash: hashToken(token) } });
  if (!reset || reset.usedAt || reset.expiresAt.getTime() < Date.now()) {
    redirect("/forgot?expired=1");
  }
  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.update({ where: { id: reset.userId }, data: { passwordHash } });
  await prisma.passwordReset.update({ where: { id: reset.id }, data: { usedAt: new Date() } });
  redirect("/login?reset=1");
}

export async function changePassword(formData: FormData): Promise<void> {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?next=/account");
  }
  const ip = clientIp(await headers());
  if (!allowAttempt(`change-password:${session.user.id}:${ip}`, 6, 15 * 60_000)) {
    redirect("/account?password=bad");
  }
  const current = String(formData.get("current") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!validPassword(password)) {
    redirect("/account?password=short");
  }
  const prisma = getPrisma();
  if (!prisma) {
    redirect("/account?password=off");
  }
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user || !(await bcrypt.compare(current, user.passwordHash))) {
    redirect("/account?password=bad");
  }
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(password, 12) } });
  await prisma.passwordReset.updateMany({ where: { userId: user.id, usedAt: null }, data: { usedAt: new Date() } });
  redirect("/account?password=ok");
}

export async function updateProfile(formData: FormData): Promise<void> {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?next=/account");
  }
  const name = String(formData.get("name") ?? "").trim();
  const rawPhone = String(formData.get("phone") ?? "");
  const phone = phoneValue(rawPhone);
  if (name.length < 2 || name.length > 120 || (rawPhone.trim() && !phone)) {
    redirect("/account?profile=bad");
  }
  const prisma = getPrisma();
  if (!prisma) {
    redirect("/account?profile=off");
  }
  await prisma.user.update({ where: { id: session.user.id }, data: { name, phone } });
  revalidatePath("/account");
  redirect("/account?profile=ok");
}

export async function adminSetPassword(formData: FormData): Promise<void> {
  await requireAdmin();
  const userId = String(formData.get("userId") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!validPassword(password)) {
    redirect("/admin?password=short");
  }
  const prisma = getPrisma();
  if (!prisma) {
    redirect("/admin?db=off");
  }
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    redirect("/admin");
  }
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(password, 12) } });
  await prisma.passwordReset.updateMany({ where: { userId: user.id, usedAt: null }, data: { usedAt: new Date() } });
  await sendMail({
    to: user.email,
    subject: `كلمة السر الجديدة — ${SITE_NAME}`,
    text: `أهلاً ${user.name}\nكلمة السر بتاعة حسابك اتغيّرت. ادخل من ${process.env["AUTH_URL"] ?? "https://courses.remonromany.com"}/login\nلو مش وصلتك كلمة السر الجديدة، كلمنا على واتساب ${CONTACT.phoneDisplay}.\n${SITE_NAME}`,
  });
  redirect("/admin?password=ok");
}
