import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/blog";
import { SERVICES } from "@/lib/constants";
import { getDoctor } from "@/lib/doctors";
import { BUSINESS } from "@/lib/business";
import { generateMeta } from "@/lib/seo";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  getBlogPostingSchema,
  getBreadcrumbSchema,
  getFAQPageSchema,
} from "@/lib/schema";
import { BreadcrumbNav } from "@/components/shared/BreadcrumbNav";
import { ContactCTA } from "@/components/shared/ContactCTA";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ArticleBody, TableOfContents, extractHeadings } from "@/components/shared/ArticleBody";
import { MedicalDisclaimer } from "@/components/shared/MedicalDisclaimer";
import { getPostImage } from "@/lib/blog-images";
import { InstagramEmbeds } from "@/components/shared/InstagramEmbeds";
import { INSTAGRAM_HANDLE } from "@/lib/instagram";
import { getReelsForBlog } from "@/lib/instagram-feed";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};
  return generateMeta({
    title: post.title,
    description: post.excerpt,
    slug: `blog/${post.slug}`,
    image: getPostImage(post).src,
    article: {
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
      section: post.category,
    },
  });
}

export default async function BlogPostPage({ params }: Props) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();
  const cover = getPostImage(post);
  const reels = await getReelsForBlog(post.slug);

  const url = `${BUSINESS.website}/blog/${post.slug}`;
  const author = post.authorSlug ? getDoctor(post.authorSlug) : undefined;
  const service = post.serviceSlug
    ? SERVICES.find((s) => s.slug === post.serviceSlug)
    : undefined;
  const related = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && p.category && p.category === post.category
  ).slice(0, 3);
  const headings = extractHeadings(post.content);

  return (
    <main className="pb-16">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Anasayfa", item: `${BUSINESS.website}/` },
          { name: "Blog", item: `${BUSINESS.website}/blog` },
          { name: post.title, item: url },
        ])}
      />
      <JsonLd
        data={getBlogPostingSchema({
          headline: post.title,
          description: post.excerpt,
          url,
          datePublished: post.date,
          dateModified: post.updatedAt,
          author,
          image: cover.src,
          sources: post.sources,
        })}
      />
      {post.faqs?.length ? <JsonLd data={getFAQPageSchema(post.faqs)} /> : null}

      <div className="page-hero">
        <div className="mx-auto max-w-[944px] px-5 py-[clamp(48px,6vw,88px)] sm:px-8">
          <BreadcrumbNav
            items={[
              { label: "Anasayfa", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />
          {post.category ? (
            <p className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.24em] text-brand-accent-dark">
              {post.category}
            </p>
          ) : null}
          <h1 className="mt-3 font-heading text-[clamp(38px,5vw,64px)] font-bold leading-[1.02] tracking-display text-white [text-wrap:pretty]">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px] text-brand-faint">
            {author ? (
              <Link
                href={`/hekimler/${author.slug}`}
                className="flex items-center gap-2.5 font-semibold text-brand-dark hover:text-brand-accent-dark"
              >
                {author.photo ? (
                  <Image
                    src={author.photo}
                    alt={author.name}
                    width={32}
                    height={32}
                    className="size-8 rounded-full object-cover object-top"
                  />
                ) : null}
                {author.name}
              </Link>
            ) : (
              <span className="font-semibold text-brand-dark">{BUSINESS.displayName}</span>
            )}
            <span className="size-1 rounded-full bg-brand-line-strong" aria-hidden />
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("tr-TR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            {post.updatedAt && post.updatedAt !== post.date ? (
              <>
                <span className="size-1 rounded-full bg-brand-line-strong" aria-hidden />
                <span>
                  Güncellendi:{" "}
                  <time dateTime={post.updatedAt}>
                    {new Date(post.updatedAt).toLocaleDateString("tr-TR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </span>
              </>
            ) : null}
            <span className="size-1 rounded-full bg-brand-line-strong" aria-hidden />
            <span>{post.readTime} okuma</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[944px] px-5 sm:px-8 py-14">
        <figure className="mb-10 overflow-hidden rounded-[22px] border border-brand-line">
          <div className="relative aspect-[16/9]">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              priority
              sizes="(max-width: 944px) 100vw, 880px"
              className="object-cover"
            />
          </div>
          <figcaption className="bg-brand-card px-4 py-2 text-[11px] text-brand-faint">Temsili görsel</figcaption>
        </figure>

        <TableOfContents headings={headings} />

        <article className="mt-10">
          <ArticleBody content={post.content} />
        </article>

        {reels.length > 0 ? (
          <section aria-labelledby="yazi-video" className="mt-12">
            <h2
              id="yazi-video"
              className="font-heading text-[clamp(22px,2.6vw,28px)] font-bold tracking-[-0.03em] text-brand-light"
            >
              Bu konuda videomuz
            </h2>
            <p className="mt-2 text-[14px] text-brand-mid">
              Hekimlerimizin Instagram hesabımızdaki kısa anlatımı ({INSTAGRAM_HANDLE}).
            </p>
            <div className="mt-5">
              <InstagramEmbeds reels={reels} bleed={false} />
            </div>
          </section>
        ) : null}

        {post.sources?.length ? (
          <section aria-labelledby="yazi-kaynaklar" className="mt-10 border-t border-brand-line pt-6">
            <h2 id="yazi-kaynaklar" className="font-heading text-[18px] font-bold text-brand-dark">
              Kaynaklar
            </h2>
            <ul className="mt-3 flex flex-col gap-2 text-[14.5px] leading-[1.6] text-brand-mid">
              {post.sources.map((s) => (
                <li key={s.url}>
                  {s.publisher}:{" "}
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand-link underline underline-offset-4 hover:text-brand-dark"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <MedicalDisclaimer className="mt-10" />

        {/* Yazı içi dönüşüm bloğu — WhatsApp birincil, telefon ikincil */}
        <div className="mt-8">
          <ContactCTA
            title="Bu konuda size özel bir değerlendirme yapalım"
            description="Durumunuza uygun tedavi ancak muayene sonrasında belirlenebilir. WhatsApp'tan yazabilir veya telefonla ulaşabilirsiniz."
            message={post.whatsappMessage}
          />
        </div>

        {service ? (
          <div className="mt-8 rounded-card border border-brand-line bg-brand-card p-[26px]">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-brand-accent-dark">
              İlgili tedavi
            </p>
            <Link
              href={`/hizmetler/${service.slug}`}
              className="mt-2 block font-heading text-[26px] font-bold leading-[1.2] text-brand-dark hover:text-brand-accent-dark"
            >
              {service.title}
            </Link>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-brand-mid">{service.desc}</p>
            <Link
              href={`/hizmetler/${service.slug}`}
              className="mt-4 inline-block text-sm font-bold text-brand-link hover:text-brand-dark"
            >
              Tedavi sayfasına git →
            </Link>
          </div>
        ) : null}

        {post.faqs?.length ? (
          <section className="mt-14" aria-labelledby="yazi-sss">
            <h2
              id="yazi-sss"
              className="mb-6 font-heading text-[clamp(24px,3.2vw,32px)] font-bold leading-[1.25] text-brand-dark"
            >
              Sık sorulan sorular
            </h2>
            <FAQAccordion items={post.faqs} />
          </section>
        ) : null}

        {related.length ? (
          <section className="mt-14 border-t border-brand-line pt-10" aria-labelledby="ilgili-yazilar">
            <p
              id="ilgili-yazilar"
              className="mb-6 text-[11px] font-extrabold uppercase tracking-[0.24em] text-brand-accent-dark"
            >
              İlgili yazılar
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="flex flex-col gap-2 rounded-panel border border-brand-line bg-brand-card p-5 transition-colors hover:border-brand-line-strong"
                >
                  <span className="font-heading text-[19px] font-bold leading-[1.25] text-brand-dark">
                    {r.title}
                  </span>
                  <span className="text-[13px] text-brand-faint">{r.readTime} okuma</span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
