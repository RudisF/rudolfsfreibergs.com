import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ShareRow from "@/components/blog/ShareRow";
import PostBackdrop from "@/components/blog/PostBackdrop";
import PostToc from "@/components/blog/PostToc";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  const ogUrl = `/blog/${post.slug}/og?title=${encodeURIComponent(
    post.title
  )}&rt=${encodeURIComponent(post.readingTime)}`;
  // Share preview: the post's banner photo, else its cover, else the text card.
  // LinkedIn and Facebook skip WebP share images, so a JPG copy sits next to each WebP banner.
  const shareImage = (post.hero ?? post.cover)?.replace(/\.webp$/, ".jpg") ?? ogUrl;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      images: [{ url: shareImage, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [shareImage],
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

async function loadContent(slug: string): Promise<ComponentType | null> {
  try {
    return (await import(`../../../content/blog/${slug}.mdx`)).default;
  } catch {
    /* fall through to .md */
  }
  try {
    return (await import(`../../../content/blog/${slug}.md`)).default;
  } catch {
    return null;
  }
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const Content = await loadContent(params.slug);
  if (!Content) notFound();

  // "Read next": the following posts in date order, wrapping around.
  const all = getAllPosts();
  const idx = all.findIndex((p) => p.slug === post.slug);
  const readNext = [...all.slice(idx + 1), ...all.slice(0, idx)].slice(0, 2);

  const base = "https://www.rudolfsfreibergs.com";
  const url = `${base}/blog/${post.slug}`;
  const person = { "@type": "Person", "@id": `${base}/#person`, name: post.author, url: `${base}/#about` };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    ...(post.summary ? { abstract: post.summary } : {}),
    datePublished: post.date,
    dateModified: post.updated,
    author: person,
    publisher: person,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    inLanguage: "en",
    url,
    image: post.hero ?? post.cover ? `${base}${(post.hero ?? post.cover)!.replace(/\.webp$/, ".jpg")}` : `${base}/blog/${post.slug}/og?title=${encodeURIComponent(
      post.title
    )}&rt=${encodeURIComponent(post.readingTime)}`,
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
      { "@type": "ListItem", position: 2, name: "Notes", item: `${base}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };
  const faqLd = post.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      ) : null}
      <ReadingProgress />

      <header className="relative isolate overflow-hidden bg-navy text-cream">
        {post.hero ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.hero}
            alt=""
            className="absolute inset-0 -z-20 h-full w-full object-cover"
            style={{ objectPosition: post.heroPosition ?? "50% 50%" }}
          />
        ) : null}
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/80 via-navy/30 to-transparent"
          aria-hidden
        />
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="mx-auto flex min-h-[300px] max-w-[1040px] flex-col justify-start pb-8 pt-9 md:min-h-[340px] md:pt-10">
            <Link href="/blog" className="meta text-cream/80 transition-colors hover:text-gold">
              ← Notes
            </Link>
            <h1 className="mt-3 text-[clamp(1.7rem,3.6vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-cream [text-shadow:0_1px_18px_rgba(5,9,23,0.6)]">
              {post.title}
            </h1>
            <p className="mt-2 text-sm font-semibold text-cream/80">
              <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}
            </p>
          </div>
        </div>
      </header>

      <div className={`post-theme-${post.theme} relative isolate text-ink`}>
        <PostBackdrop theme={post.theme} />
        <Container className="pb-10 pt-8 md:pb-14 md:pt-10">
          <div className="mx-auto max-w-[42rem] xl:grid xl:max-w-none xl:grid-cols-[minmax(0,42rem)_15rem] xl:justify-center xl:gap-16">
          <article className="mx-auto w-full max-w-[42rem] xl:col-start-1">
            {post.summary ? (
              <aside
                aria-label="In short"
                className="mb-8 rounded-r-lg border-l-4 border-gold bg-white/40 px-5 py-4 text-base leading-relaxed text-ink"
              >
                <strong>In short:</strong> {post.summary}
              </aside>
            ) : null}
            <PostToc variant="inline" />
            <div data-post-body className="prose prose-ink prose-h2:mb-3 prose-h2:mt-11 prose-h2:text-[1.35rem] prose-h2:font-bold prose-h2:leading-snug prose-h2:tracking-[-0.015em] prose-p:my-4 prose-ol:my-3 prose-ul:my-3 prose-li:my-1.5 prose-p:leading-[1.8] prose-li:leading-[1.65] prose-blockquote:my-10 prose-blockquote:border-l-4 prose-blockquote:border-gold prose-blockquote:pl-6 prose-blockquote:text-[1.25rem] prose-blockquote:font-semibold prose-blockquote:leading-snug [&_blockquote_p::before]:content-none [&_blockquote_p::after]:content-none [&_blockquote_p]:my-0 prose-h3:mb-2 prose-h3:mt-8 prose-h3:text-[1.08rem] [&_h2+h3]:!mt-3 [&_h2+p]:!mt-1 [&_h3+p]:!mt-1 [&_h2+ul]:!mt-1 [&_h3+ul]:!mt-1 [&_h3+table]:!mt-2 prose-h3:font-bold prose-ul:pl-5 prose-ol:pl-5 prose-li:pl-1 [&_ul>li::marker]:text-gold [&_ol>li::marker]:font-semibold [&_ol>li::marker]:text-gold-deep prose-img:mx-auto prose-img:my-8 prose-img:block prose-img:max-h-[560px] prose-img:w-auto prose-img:max-w-full prose-img:rounded-sm [&_p:has(img)]:mb-8 [&_p:has(img)]:text-center [&_p:has(img)]:text-base [&_p:has(img)]:italic [&_p:has(img)]:text-stone [&_li>p]:my-0 [&_p:has(+ol)]:mb-2 [&_p:has(+ul)]:mb-2 [&>p:first-of-type]:text-[1.2rem] [&>p:first-of-type]:font-semibold [&>p:first-of-type]:leading-snug [&>p:first-of-type]:text-ink">
              <Content />
            </div>


            <div className="mt-12 border-t border-ink/15 pt-6">
              <ShareRow title={post.title} />
            </div>
          </article>
          <aside className="hidden xl:col-start-2 xl:block">
            <div className="sticky top-20">
              <PostToc variant="sidebar" />
            </div>
          </aside>
          </div>

          {readNext.length > 0 && (
            <div className="mx-auto mt-16 max-w-4xl">
              <h2 className="meta text-stone">Read next</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {readNext.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group rounded-sm border border-ink/15 bg-white/40 p-6 text-ink transition-colors hover:border-gold"
                  >
                    <h3 className="text-xl font-extrabold leading-snug transition-colors group-hover:text-gold-deep">
                      {p.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/70">
                      {p.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </div>
    </>
  );
}
