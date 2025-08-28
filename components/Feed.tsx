import PostItem from "./PostItem";

export interface Post {
  id: number;
  content: string;
  created_at: string;
  author_name: string | null;
  author_image: string | null;
  like_count: number;
  comment_count: number;
  liked_by_me?: boolean;
}

export default function Feed({ initialFeed }: { initialFeed: Post[] }) {
  return (
    <div className="space-y-3">
      {initialFeed.length === 0 && (
        <div className="card text-neutral-400">No posts yet. Be the first.</div>
      )}
      {initialFeed.map((p) => <PostItem key={p.id} post={p} />)}
    </div>
  );
}
