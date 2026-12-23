import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getPostSlugs, blogPosts } from "@/data/blog";
import { absoluteUrl, BRAND_NAME, buildBreadcrumbJsonLd, buildFaqPageJsonLd, buildPersonJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
const CtaBand = dynamic(() => import("@/components/sections/CtaBand"));
function renderRichText(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) {
      const [, label, href] = match;
      if (href.startsWith("/")) {
        return (
          <Link key={i} href={href} className="font-semibold text-pine underline underline-offset-2 decoration-pine/60 transition hover:text-pine-bright">
            {label}
          </Link>
        );
      }
      return (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-pine underline underline-offset-2 decoration-pine/60 transition hover:text-pine-bright">
          {label}
        </a>
      );
    }
    // Bold: **text** renders as <strong>. Content has no other markup.
    return (
      <Fragment key={i}>
        {part.split(/(\*\*[^*]+\*\*)/g).map((chunk, j) => {
          const bold = chunk.match(/^\*\*([^*]+)\*\*$/);
          if (!bold) return chunk;
          return <strong key={j}>{bold[1]}</strong>;
        })}
      </Fragment>
    );
  });
}

export const dynamicParams = false;

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const ogImage = absoluteUrl(post.image ?? "/images/og-default.jpg");
  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      siteName: BRAND_NAME,
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      url: absoluteUrl(`/blog/${post.slug}`),
      publishedTime: post.publishedAt, authors: ["Abdul Rehman"],
      images: [
        {
            url: ogImage,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: post.title,
        },
    ],
    }, 
      twitter: {
          card: "summary_large_image",
        site: "@abdulrehman_tec",
        creator: "@abdulrehman_tec",
        title: post.metaTitle,
        description: post.metaDescription,
        images: [
          {
              url: ogImage,
            width: 1200,
            height: 630,
            alt: post.title,
          },
      ],
      },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

    const pageUrl = absoluteUrl(`/blog/${post.slug}`);

  const related = blogPosts
      .filter((p) => p.slug !== post.slug)
      .map((p) => ({
        post: p,
        score:
          (p.category === post.category ? 2 : 0) +
          p.tags.filter((t) => post.tags.includes(t)).length,
      }))
      .sort(
        (a, b) =>
          b.score - a.score ||
          b.post.publishedAt.localeCompare(a.post.publishedAt),
      )
      .slice(0, 6)
      .map((r) => r.post); const serviceHref = post.category === "AI Automation" ? "/services/ai-automation" : post.category === "Paid Ads" ? "/services/performance-marketing" : "/services/seo"; const serviceLabel = post.category === "AI Automation" ? "AI automation services" : post.category === "Paid Ads" ? "Performance marketing services" : "SEO services";

  const chronological = [...blogPosts].sort(
    (a, b) =>
      a.publishedAt.localeCompare(b.publishedAt) ||
      a.slug.localeCompare(b.slug),
  );
  const postIndex = chronological.findIndex((p) => p.slug === post.slug);
  const prevPost = postIndex > 0 ? chronological[postIndex - 1] : null;
  const nextPost =
    postIndex >= 0 && postIndex < chronological.length - 1
      ? chronological[postIndex + 1]
      : null;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": pageUrl,
    headline: post.title,
    description: post.metaDescription,
    url: pageUrl,
    image: absoluteUrl(post.image ?? "/images/og-default.jpg"),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: pageUrl,
    author: buildPersonJsonLd(),
    publisher: buildPersonJsonLd(),
  };

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  // Blog-post FAQ sections are stored as one section headed
  // "Frequently asked questions" whose paragraphs alternate
  // "Q: "... / "A: "... strings. Find it by heading — it is not
  // always the last section. Markdown links in answers are stripped
  // to plain text before emitting JSON-LD.
  const stripFaqMarkdown = (text: string) =>
      text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const faqSection = post.sections.find(
    (section) => section.heading === "Frequently asked questions",
    );
  const faqEntries: Array<{ question: string; answer: string }> = [];
  if (faqSection) {
    for (let i = 0; i + 1 < faqSection.paragraphs.length; i += 2) {
      const question = faqSection.paragraphs[i];
      const answer = faqSection.paragraphs[i + 1];
      if (question.startsWith("Q: ") && answer.startsWith("A: ")) {
        faqEntries.push({
          question: stripFaqMarkdown(question.slice(3).trim()),
          answer: stripFaqMarkdown(answer.slice(3).trim()),
        });
      }
    }
  }
  const faqLd =
      faqEntries.length > 0 ? buildFaqPageJsonLd(faqEntries) : null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbLd} />
      {faqLd && <JsonLd data={faqLd} />}
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <article className="mt-8">
        <header>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-pine">Blog</p>
          <h1 className="mt-4 text-4xl font-black leading-[1.06] tracking-tight text-ink md:text-6xl">
            {post.titleHighlight
          ? post.title.split(post.titleHighlight).map((part, index) => (
              <Fragment key={index}>
                {index > 0 && (
                  <span className="bg-gradient-to-r from-pine-bright via-pine to-gold bg-clip-text text-transparent">
                    {post.titleHighlight}
                  </span>
                )}
                {part}
              </Fragment>
            ))
          : post.title}
          </h1>
          <p className="mt-4 text-sm font-medium text-neutral-600">Abdul Rehman · <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time></p>
          <p className="mt-4 text-sm leading-relaxed text-neutral-700">Related service: <Link href={serviceHref} className="font-semibold text-neutral-900 underline">{serviceLabel}</Link></p>
          {post.sample && (
            <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              Sample content — a placeholder article demonstrating the blog layout until real
              posts are published.
            </p>
          )}
        </header>

      {post.image && (
        <Image
          src={post.image}
          alt={`Cover image for: ${post.title}`}
          width={1200}
          height={630}
          sizes="(max-width: 768px) 100vw, 800px"
          className="mt-8 w-full rounded-2xl"
          priority
        />
      )}

        <div className="mt-10 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading} aria-labelledby={section.heading.replace(/\W+/g, "-").toLowerCase()}>
              <h2
                id={section.heading.replace(/\W+/g, "-").toLowerCase()}
                className="text-2xl font-bold tracking-tight text-neutral-900"
              >
                {section.heading}
              </h2>
              {section.table && (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm leading-relaxed text-neutral-700">
                  <thead>
                    <tr>
                      {section.table.headers.map((h) => (
                        <th key={h} className="border border-neutral-200 bg-pine px-3 py-2 font-bold text-white">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row[0]}>
                        <th scope="row" className="border border-neutral-200 bg-neutral-50 px-3 py-2 font-bold text-neutral-900">{row[0]}</th>
                        {row.slice(1).map((cell) => (
                          <td key={cell} className="border border-neutral-200 px-3 py-2">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {section.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 leading-relaxed text-neutral-700">{renderRichText(p)}</p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-neutral-700">
                  {section.bullets.map((b) => (
                    <li key={b.slice(0, 40)}>{renderRichText(b)}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <footer className="mt-12 border-t border-neutral-200 pt-8">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
                {tag}
              </span>
            ))}
          </div>
        </footer>

      <section aria-label="Share this post" className="mt-12 flex flex-wrap items-center gap-3 border-t border-neutral-200 pt-8">
        <p className="text-sm font-semibold text-neutral-900">Share this post:</p>
        <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-neutral-300 px-3 py-1 text-sm font-medium text-neutral-700 transition hover:border-pine hover:text-pine">Share on X</a>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-neutral-300 px-3 py-1 text-sm font-medium text-neutral-700 transition hover:border-pine hover:text-pine">Share on Facebook</a>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-neutral-300 px-3 py-1 text-sm font-medium text-neutral-700 transition hover:border-pine hover:text-pine">Share on LinkedIn</a>
        <a href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${pageUrl}`)}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-neutral-300 px-3 py-1 text-sm font-medium text-neutral-700 transition hover:border-pine hover:text-pine">Share on WhatsApp</a>
      </section>
                      <aside className="group mt-12 rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-pine hover:bg-pine"><p className="leading-relaxed text-neutral-700 group-hover:text-white">Want help with this? <Link href={serviceHref} className="font-semibold text-neutral-900 underline group-hover:text-white">{serviceLabel}</Link> — or <Link href="/contact" className="font-semibold text-neutral-900 underline group-hover:text-white">book a free SEO audit</Link>.</p></aside></article>

      <section aria-labelledby="author-heading" className="group mt-12 rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-pine hover:bg-pine"><h2 id="author-heading" className="text-2xl font-bold tracking-tight text-neutral-900 group-hover:text-white">About the author</h2><p className="mt-3 text-lg font-semibold text-neutral-900 group-hover:text-white">Abdul Rehman</p><p className="text-sm text-neutral-600 group-hover:text-white">SEO Specialist &amp; Full-Stack Web Developer</p><p className="mt-3 leading-relaxed text-neutral-700 group-hover:text-white">Abdul Rehman is an SEO and digital marketing consultant in Lahore, Pakistan. One person doing SEO, Google &amp; Meta Ads, websites and AI automation.</p><Link href="/about" className="mt-4 inline-flex items-center gap-1 font-semibold text-neutral-900 underline underline-offset-4 group-hover:text-white">More about Abdul Rehman</Link></section> {related.length > 0 && (
        <section aria-labelledby="more-posts-heading" className="mt-16">
          <h2 id="more-posts-heading" className="text-2xl font-bold tracking-tight text-neutral-900">
            More notes
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group block rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-pine hover:bg-pine">
                <h3 className="text-lg font-bold text-neutral-900 group-hover:text-white">
                  <span>{p.title}</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700 group-hover:text-white">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(prevPost || nextPost) && (
        <nav aria-label="More posts" className="mt-16 grid gap-6 sm:grid-cols-2">
          {prevPost ? (
            <Link
              href={`/blog/${prevPost.slug}`}
              className="group block rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-pine hover:bg-pine"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-600 group-hover:text-white">
                Previous post
              </p>
              <p className="mt-2 text-lg font-bold text-neutral-900 group-hover:text-white">
                {prevPost.title}
              </p>
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
          {nextPost && (
            <Link
              href={`/blog/${nextPost.slug}`}
              className="group block rounded-2xl border border-neutral-200 bg-white p-6 text-right transition hover:border-pine hover:bg-pine"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-600 group-hover:text-white">
                Next post
              </p>
              <p className="mt-2 text-lg font-bold text-neutral-900 group-hover:text-white">
                {nextPost.title}
              </p>
            </Link>
          )}
        </nav>
      )}

      <div className="mt-16">
        <CtaBand />
      </div>
    </main>
  );
}
