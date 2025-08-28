"use client";

import { useState } from "react";

export default function Composer() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    const res = await fetch("/api/post", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    setLoading(false);
    if (res.ok) {
      setContent("");
      window.location.reload();
    } else {
      alert("Failed to post");
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-3">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="input min-h-[90px]"
        placeholder="What's happening?"
      />
      <div className="flex justify-end">
        <button disabled={loading} className="btn btn-primary">{loading ? "Posting..." : "Post"}</button>
      </div>
    </form>
  );
}
