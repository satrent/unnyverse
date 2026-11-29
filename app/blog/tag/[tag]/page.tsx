import type { Metadata } from "next";
import { getAllPosts, getAllTags } from "@/lib/content";
import PostList from "@/components/PostList";
import TagFilter from "@/components/TagFilter";

type Props = { params: Promise<{ tag: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Blog: ${(await params).tag}` };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const posts = getAllPosts().filter((p) => p.tags.includes(tag));
  return (
    <>
      <h1 className="page-title">Blog: {tag}</h1>
      <TagFilter active={tag} />
      <PostList posts={posts} />
    </>
  );
}
