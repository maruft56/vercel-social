import { NextResponse } from "next/server";
import { createPost, ensureSchema } from "@/lib/db";

export async function POST(req: Request) {
  try {
    await ensureSchema();
    const { content } = await req.json();
    if (!content || typeof content !== "string" || content.trim().length === 0) {
      return NextResponse.json({ error: "Content required" }, { status: 400 });
    }
    if (content.length > 2000) {
      return NextResponse.json({ error: "Too long (max 2000)" }, { status: 400 });
    }
    const created = await createPost(content.trim());
    return NextResponse.json({ ok: true, id: created.id });
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? "Server error" }, { status: e.message === "Unauthorized" ? 401 : 500 });
  }
}
