import { NextResponse } from "next/server";
import { ensureSchema, toggleLike } from "@/lib/db";

export async function POST(req: Request) {
  try {
    await ensureSchema();
    const { postId } = await req.json();
    if (!postId || typeof postId !== "number") {
      return NextResponse.json({ error: "postId required" }, { status: 400 });
    }
    const result = await toggleLike(postId);
    return NextResponse.json({ ok: true, ...result });
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? "Server error" }, { status: e.message === "Unauthorized" ? 401 : 500 });
  }
}
