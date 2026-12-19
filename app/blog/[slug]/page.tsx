import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ShareRow from "@/components/blog/ShareRow";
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
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      images: [{ url: ogUrl, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogUrl],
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: post.author },
    url: `${base}/blog/${post.slug}`,
    image: `${base}/blog/${post.slug}/og?title=${encodeURIComponent(
      post.title
    )}&rt=${encodeURIComponent(post.readingTime)}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress />

      <header className="bg-navy px-6 pb-9 pt-8 md:px-10 md:pb-11 md:pt-10">
        <div className="mx-auto max-w-[42rem]">
          <Link href="/blog" className="meta text-gold transition-colors hover:text-cream">
            ← Notes
          </Link>
          <h1 className="mt-5 text-[clamp(1.75rem,4.4vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-cream">
            {post.title}
          </h1>
          <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-on-navy">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}
          </p>
        </div>
      </header>

      <div className="bg-[#F3EFE4] text-ink">
        <Container className="py-10 md:py-14">
          <article className="mx-auto max-w-[42rem]">
            <div className="prose prose-ink prose-lg prose-h2:mb-3 prose-h2:mt-11 prose-h2:text-[1.5rem] prose-h2:font-bold prose-h2:leading-snug prose-h2:tracking-[-0.015em] prose-p:my-4 prose-ol:my-3 prose-ul:my-3 prose-li:my-1 prose-p:leading-[1.8] prose-li:leading-[1.75] prose-img:mx-auto prose-img:my-8 prose-img:block prose-img:max-h-[560px] prose-img:w-auto prose-img:max-w-full prose-img:rounded-sm [&_p:has(img)]:mb-8 [&_p:has(img)]:text-center [&_p:has(img)]:text-base [&_p:has(img)]:italic [&_p:has(img)]:text-stone [&_li>p]:my-0 [&_p:has(+ol)]:mb-2 [&_p:has(+ul)]:mb-2 [&>p:first-of-type]:text-[1.4rem] [&>p:first-of-type]:font-semibold [&>p:first-of-type]:leading-snug [&>p:first-of-type]:text-ink">
              <Content />
            </div>

            <div className="mt-12 border-t border-ink/15 pt-6">
              <ShareRow title={post.title} />
            </div>
          </article>

          {readNext.length > 0 && (
            <div className="mx-auto mt-16 max-w-4xl">
              <h2 className="meta text-stone">Read next</h2>
              <div className="mt-4 grid grid-cols-1 gap-[3px] sm:grid-cols-2">
                {readNext.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group bg-navy p-6 text-cream transition-colors hover:bg-navy-2"
                  >
                    <div className="meta text-gold">
                      {formatDate(p.date)} · {p.readingTime}
                    </div>
                    <h3 className="mt-2 text-xl font-extrabold leading-snug transition-colors group-hover:text-gold">
                      {p.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-on-navy">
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
