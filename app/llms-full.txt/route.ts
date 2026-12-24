import { BUSINESS } from "@/lib/business";
import { BLOG_POSTS } from "@/lib/blog";

export const dynamic = "force-static";

/** Site içi göreli bağlantıları tam adrese çevirir. */
const absolute = (text: string) => text.replace(/\]\(\//g, `](${BUSINESS.website}/`);

/** llms-full.txt — bilgi yazılarının tam metni (Markdown). Özet dizin: /llms.txt */
export function GET() {
  const posts = BLOG_POSTS.map((p) =>
    [
      `# ${p.title}`,
      `Adres: ${BUSINESS.website}/blog/${p.slug}\nYayın: ${p.date}${p.updatedAt ? `\nGüncelleme: ${p.updatedAt}` : ""}`,
      absolute(p.content),
      p.faqs?.length
        ? `## Sık sorulan sorular\n\n${p.faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}`
        : "",
      p.sources?.length
        ? `## Kaynaklar\n\n${p.sources.map((s) => `- ${s.publisher}: [${s.title}](${s.url})`).join("\n")}`
        : "",
    ]
      .filter(Boolean)
      .join("\n\n")
  ).join("\n\n---\n\n");

  const body = `# ${BUSINESS.displayName} — bilgi yazıları

> Genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.
> Klinik bilgileri ve tedavi özetleri: ${BUSINESS.website}/llms.txt

${posts}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
