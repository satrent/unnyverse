import Link from "next/link";
import { getAllTags } from "@/lib/content";

export default function TagFilter({ active }: { active?: string }) {
  const tags = getAllTags();
  return (
    <nav className="tag-filter" aria-label="Filter by tag">
      <Link href="/blog/" className={!active ? "active" : undefined}>All posts</Link>
      {tags.map(({ tag, count }) => (
        <Link key={tag} href={`/blog/tag/${tag}/`} className={active === tag ? "active" : undefined}>
          {tag} ({count})
        </Link>
      ))}
    </nav>
  );
}
