import { BUSINESS } from "@/lib/business";
import { BLOG_POSTS } from "@/lib/blog";

export const dynamic = "force-static";

const esc = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Blog RSS beslemesi — en yeni yazı önce. */
export function GET() {
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const items = posts
    .map((p) => {
      const url = `${BUSINESS.website}/blog/${p.slug}`;
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>${p.category ? `\n      <category>${esc(p.category)}</category>` : ""}
      <description>${esc(p.excerpt)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(BUSINESS.brandName)} Blog</title>
    <link>${BUSINESS.website}/blog</link>
    <description>Ağız ve diş sağlığı rehberleri</description>
    <language>tr-TR</language>
    <atom:link href="${BUSINESS.website}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
