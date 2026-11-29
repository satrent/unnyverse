// Every file in content/pages becomes a page at the matching URL,
// e.g. content/pages/resources/cashew-queso.html -> /resources/cashew-queso/
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPages, getPage } from "@/lib/content";
import Prose from "@/components/Prose";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPages().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function ContentPage({ params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  return (
    <article className={`page-${page.slug.join("-")}`}>
      <h1 className="page-title">{page.title}</h1>
      <Prose html={page.html} />
    </article>
  );
}
