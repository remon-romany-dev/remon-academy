import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "@/auth.config";
import { getPrisma } from "@/lib/prisma";

const dummyPasswordHash = bcrypt.hashSync("academy-dummy-password", 12);

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: { label: "الإيميل" },
        password: { label: "كلمة السر" },
      },
      authorize: async (credentials) => {
        const email = String(credentials.email ?? "")
          .toLowerCase()
          .trim();
        const password = String(credentials.password ?? "");
        if (!email || !password) {
          return null;
        }
        const prisma = getPrisma();
        if (!prisma) {
          return null;
        }
        const user = await prisma.user.findUnique({ where: { email } });
        const matches = await bcrypt.compare(password, user?.passwordHash ?? dummyPasswordHash);
        if (!user || !matches) {
          return null;
        }
        return { id: user.id, email: user.email, name: user.name, role: user.role };
      },
    }),
  ],
});
