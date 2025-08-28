import { sql } from "@vercel/postgres";
import type { Row } from "@vercel/postgres";
import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth";

export async function ensureSchema() {
  await sql`CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    image TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
  );`;
  await sql`CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    author_email TEXT NOT NULL REFERENCES users(email) ON DELETE CASCADE,
    content TEXT NOT NULL CHECK (char_length(content) <= 2000),
    created_at TIMESTAMPTZ DEFAULT NOW()
  );`;
  await sql`CREATE TABLE IF NOT EXISTS likes (
    user_email TEXT NOT NULL REFERENCES users(email) ON DELETE CASCADE,
    post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_email, post_id)
  );`;
}

export async function upsertUserFromSession() {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email;
  if (!email) return null;
  const name = session?.user?.name ?? null;
  const image = session?.user?.image ?? null;
  await sql`INSERT INTO users (email, name, image) VALUES (${email}, ${name}, ${image})
            ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, image = EXCLUDED.image;`;
  return email;
}

export async function createPost(content: string) {
  const email = await upsertUserFromSession();
  if (!email) throw new Error("Unauthorized");
  const { rows } = await sql`INSERT INTO posts (author_email, content) VALUES (${email}, ${content}) RETURNING id;`;
  return rows[0];
}

export async function toggleLike(postId: number) {
  const email = await upsertUserFromSession();
  if (!email) throw new Error("Unauthorized");
  // check if exists
  const existing = await sql`SELECT 1 FROM likes WHERE user_email=${email} AND post_id=${postId};`;
  if (existing.rowCount && existing.rowCount > 0) {
    await sql`DELETE FROM likes WHERE user_email=${email} AND post_id=${postId};`;
    return { liked: false };
  } else {
    await sql`INSERT INTO likes (user_email, post_id) VALUES (${email}, ${postId});`;
    return { liked: true };
  }
}

export type FeedRow = {
  id: number;
  content: string;
  created_at: string;
  author_name: string | null;
  author_image: string | null;
  like_count: number;
  comment_count: number;
  liked_by_me?: boolean;
};

export async function listFeed(): Promise<FeedRow[]> {
  const session = await getServerSession(authOptions);
  const me = session?.user?.email ?? null;
  const { rows } = await sql`SELECT
      p.id,
      p.content,
      p.created_at,
      u.name AS author_name,
      u.image AS author_image,
      (SELECT COUNT(*)::int FROM likes l WHERE l.post_id = p.id) AS like_count,
      0::int AS comment_count,
      (SELECT EXISTS(SELECT 1 FROM likes l2 WHERE l2.post_id=p.id AND l2.user_email=${me})) AS liked_by_me
    FROM posts p
    JOIN users u ON u.email = p.author_email
    ORDER BY p.created_at DESC
    LIMIT 50;` as unknown as { rows: FeedRow[] };
  return rows;
}

export async function getMyPosts(email: string): Promise<FeedRow[]> {
  const { rows } = await sql`SELECT
      p.id, p.content, p.created_at,
      u.name AS author_name, u.image AS author_image,
      (SELECT COUNT(*)::int FROM likes l WHERE l.post_id = p.id) AS like_count,
      0::int AS comment_count,
      false AS liked_by_me
    FROM posts p
    JOIN users u ON u.email = p.author_email
    WHERE p.author_email = ${email}
    ORDER BY p.created_at DESC;` as unknown as { rows: FeedRow[] };
  return rows;
}
