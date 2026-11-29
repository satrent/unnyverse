// The blog's RSS feed, at /feed.xml on the live site.
// Built once at build time into a plain file, like the rest of the site.
// Feed readers (Feedly, Inoreader, etc.) and email tools can follow it to get new posts.
import { getAllPosts } from "@/lib/content";
import { SITE_URL as SITE } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Feed readers show posts outside the site, so links and pictures need the full address.
function absoluteUrls(html: string) {
  return html.replace(/(href|src)="\/(?!\/)/g, `$1="${SITE}/`);
}

// Keep "]]>" inside a post from ending the CDATA block early.
function cdata(s: string) {
  return `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
}

export function GET() {
  const posts = getAllPosts();

  const items = posts
    .map((p) => {
      const url = `${SITE}/blog/${p.slug}/`;
      const pubDate = p.date ? new Date(`${p.date}T12:00:00Z`).toUTCString() : "";
      return `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
${pubDate ? `      <pubDate>${pubDate}</pubDate>\n` : ""}${p.tags.map((t) => `      <category>${escapeXml(t)}</category>\n`).join("")}${p.excerpt ? `      <description>${escapeXml(p.excerpt)}</description>\n` : ""}      <content:encoded>${cdata(absoluteUrls(p.html))}</content:encoded>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Unny Nambudiripad · Blog</title>
    <link>${SITE}/blog/</link>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Posts from Unny Nambudiripad.</description>
    <language>en-us</language>
${posts[0]?.date ? `    <lastBuildDate>${new Date(`${posts[0].date}T12:00:00Z`).toUTCString()}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
