import type { Metadata } from "next";
import { getAllPosts } from "@/lib/content";
import PostList from "@/components/PostList";
import TagFilter from "@/components/TagFilter";

export const metadata: Metadata = { title: "Blog" };

export default function BlogIndex() {
  return (
    <>
      <h1 className="page-title">Blog</h1>
      <p className="feed-link">
        Follow along in a feed reader: <a href="/feed.xml">RSS feed</a>
      </p>
      <TagFilter />
      <PostList posts={getAllPosts()} />
    </>
  );
}
