import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { notFound } from "next/navigation";
import { getMyPosts } from "@/lib/db";
import Feed from "@/components/Feed";

export default async function MePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) notFound();
  const posts = await getMyPosts(session.user.email);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">My Profile</h1>
      <div className="card">
        <div className="flex items-center gap-3">
          {session.user.image && <img src={session.user.image} alt="avatar" className="w-12 h-12 rounded-full" />}
          <div>
            <div className="font-medium">{session.user.name ?? "User"}</div>
            <div className="text-sm text-neutral-400">{session.user.email}</div>
          </div>
        </div>
      </div>
      <h2 className="text-xl font-semibold">My Posts</h2>
      <Feed initialFeed={posts} />
    </div>
  );
}
