import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export const metadata = {
  title: "Vercel Social Starter",
  description: "Tiny social app built with Next.js + NextAuth + Vercel Postgres",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);
  return (
    <html lang="en">
      <body>
        <header className="border-b border-neutral-800">
          <nav className="container flex items-center justify-between h-14">
            <Link href="/" className="font-semibold">Vercel Social</Link>
            <div className="flex items-center gap-3">
              {session?.user ? (
                <>
                  <Link href="/me" className="btn">My Profile</Link>
                  <form action="/api/auth/signout" method="post">
                    <button className="btn">Sign out</button>
                  </form>
                </>
              ) : (
                <form action="/api/auth/signin" method="post">
                  <button className="btn btn-primary">Sign in with GitHub</button>
                </form>
              )}
            </div>
          </nav>
        </header>
        <main className="container py-6">{children}</main>
        <footer className="container py-10 text-sm text-neutral-400">
          Built for you on Next.js • Deploy on <a className="link" href="https://vercel.com" target="_blank">Vercel</a>
        </footer>
      </body>
    </html>
  );
}
