import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllPosts, getPost } from "@/lib/content";
import Prose from "@/components/Prose";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post
    ? { title: post.title, description: post.excerpt, openGraph: post.image ? { images: [post.image] } : undefined }
    : {};
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const all = getAllPosts();
  const i = all.findIndex((p) => p.slug === post.slug);
  const newer = all[i - 1];
  const older = all[i + 1];

  return (
    <article className="post">
      <p className="post-meta">
        {formatDate(post.date)}
        {post.tags.map((t) => (
          <Link key={t} href={`/blog/tag/${t}/`} className="tag">{t}</Link>
        ))}
      </p>
      <h1 className="page-title">{post.title}</h1>
      <Prose html={post.html} />
      <nav className="post-nav" aria-label="More posts">
        {older ? <Link href={`/blog/${older.slug}/`}>← {older.title}</Link> : <span />}
        {newer ? <Link href={`/blog/${newer.slug}/`}>{newer.title} →</Link> : <span />}
      </nav>
    </article>
  );
}
