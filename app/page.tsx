import Feed from "@/components/Feed";
import Composer from "@/components/Composer";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { ensureSchema, listFeed } from "@/lib/db";

export default async function HomePage() {
  await ensureSchema();
  const session = await getServerSession(authOptions);
  const feed = await listFeed();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Home</h1>
      {session?.user && <Composer />}
      <Feed initialFeed={feed} />
    </div>
  );
}
