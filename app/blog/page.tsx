import type { Metadata } from "next";
import { getAllPosts } from "@/lib/content";
import PostList from "@/components/PostList";
import TagFilter from "@/components/TagFilter";

export const metadata: Metadata = { title: "Blog" };

export default function BlogIndex() {
  return (
    <>
      <h1 className="page-title">Blog</h1>
      <TagFilter />
      <PostList posts={getAllPosts()} />
    </>
  );
}
