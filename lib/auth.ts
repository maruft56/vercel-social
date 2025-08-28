import type { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";

export const authOptions: NextAuthOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID ?? "",
      clientSecret: process.env.GITHUB_SECRET ?? "",
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async session({ session, token }) {
      // surface GitHub name/image/email to session
      if (session.user) {
        session.user.name = session.user.name ?? (token.name as string | null);
        session.user.email = session.user.email ?? (token.email as string | null);
        session.user.image = session.user.image ?? (token.picture as string | null);
      }
      return session;
    },
  },
};
