import Link from "next/link";
import { formatDate, type Post } from "@/lib/content";

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="post-list">
      {posts.map((p) => (
        <li key={p.slug}>
          <Link href={`/blog/${p.slug}/`} className="post-card">
            {p.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image} alt="" loading="lazy" />
            ) : (
              <span className="post-card-noimg" aria-hidden="true">U</span>
            )}
            <span className="post-card-body">
              <span className="post-meta">
                {formatDate(p.date)}
                {p.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </span>
              <span className="post-card-title">{p.title}</span>
              {p.excerpt && <span className="post-card-excerpt">{p.excerpt}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
