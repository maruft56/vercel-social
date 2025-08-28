"use client";

import { Post } from "./Feed";
import { useState } from "react";

export default function PostItem({ post }: { post: Post }) {
  const [liked, setLiked] = useState(post.liked_by_me ?? false);
  const [likes, setLikes] = useState(post.like_count);

  async function toggleLike() {
    setLiked(!liked);
    setLikes(likes + (liked ? -1 : 1));
    const res = await fetch("/api/like", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId: post.id }),
    });
    if (!res.ok) {
      // revert on failure
      setLiked(!liked);
      setLikes(likes + (liked ? 1 : -1));
    }
  }

  return (
    <article className="card space-y-2">
      <div className="flex gap-3">
        {post.author_image && <img src={post.author_image} alt="avatar" className="w-10 h-10 rounded-full" />}
        <div className="flex-1">
          <div className="font-medium">{post.author_name ?? "User"}</div>
          <div className="text-sm text-neutral-500">{new Date(post.created_at).toLocaleString()}</div>
        </div>
      </div>
      <p className="whitespace-pre-wrap">{post.content}</p>
      <div className="flex items-center gap-4 pt-2">
        <button onClick={toggleLike} className="btn">{liked ? "♥️ Liked" : "♡ Like"} ({likes})</button>
        <a className="btn" href="#">💬 Comments ({post.comment_count})</a>
      </div>
    </article>
  );
}
