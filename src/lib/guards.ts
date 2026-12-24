import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/prisma";

export async function requireUser() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  return session;
}

export async function accountIsAdmin(userId: string | undefined): Promise<boolean> {
  if (!userId) {
    return false;
  }
  const prisma = getPrisma();
  if (!prisma) {
    return false;
  }
  const account = await prisma.user.findUnique({ where: { id: userId }, select: { role: true } });
  return account?.role === "admin";
}

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?next=/admin");
  }
  if (!(await accountIsAdmin(session.user.id))) {
    redirect("/account");
  }
  return session;
}
