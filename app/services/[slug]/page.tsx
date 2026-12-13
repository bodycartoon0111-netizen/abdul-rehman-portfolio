import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { getServiceDetail } from "@/data/service-details";
import { projects } from "@/data/projects";
import {
  absoluteUrl,
  BRAND_NAME,
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
const CtaBand = dynamic(() => import("@/components/sections/CtaBand"));
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const detail = getServiceDetail(slug);
  if (!detail) return {};
  return {
    title: { absolute: detail.metaTitle },
    description: detail.metaDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      siteName: BRAND_NAME,
      title: detail.metaTitle,
      description: detail.metaDescription,
      type: "website",
      url: absoluteUrl(`/services/${slug}`),
      images: [
        {
            url: absoluteUrl("/images/og-default.jpg"),
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: "Abdul Rehman - Freelance SEO Specialist",
        },
    ],
    },
        twitter: {
            card: "summary_large_image",
          site: "@abdulrehman_tec",
          creator: "@abdulrehman_tec",
          title: detail.metaTitle,
          description: detail.metaDescription,
          images: [
            {
                url: absoluteUrl("/images/og-default.jpg"),
              width: 1200,
              height: 630,
              alt: "Abdul Rehman - Freelance SEO Specialist",
            },
        ],
        },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const detail = getServiceDetail(slug);
  if (!service || !detail) notFound();

    const howToLd = {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: `How ${service.name} works`,
          description: detail.metaDescription,
          step: detail.process.map((step) => ({
                  "@type": "HowToStep",
                  name: step.title,
                  text: step.description,
          })),
    };
  
  const relatedProjects = projects.filter(
    (p) => p.relatedServices.includes(slug) || p.services.includes(slug)
  );
  const selfIndex = services.findIndex((s) => s.slug === slug);
  const otherServices = [
    ...services.slice(selfIndex + 1),
    ...services.slice(0, selfIndex),
  ].slice(0, 6); const relatedPost =
    slug === "local-seo"
      ? { href: "/blog/local-vs-national-vs-international-seo", label: "Local SEO vs National SEO vs International SEO: What Does Your Business Need?" }
      : slug === "ai-automation"
        ? { href: "/blog/ai-automation-small-businesses", label: "AI Automation for Small Business: How It Can Save Time and Operating Costs" }
        : slug === "seo"
          ? { href: "/blog/how-to-choose-seo-specialist", label: "How to Choose an SEO Specialist for Your Business" }
          : slug === "google-ads"
            ? { href: "/blog/google-ads-budget-guide", label: "How Much to Spend on Google Ads: A Practical Budget Guide" }
            : slug === "meta-ads"
              ? { href: "/blog/google-ads-vs-meta-ads", label: "Google Ads vs Meta Ads: Which Platform Is Better for Your Business?" }
              : slug === "web-development"
                ? { href: "/blog/seo-friendly-website", label: "How to Build an SEO-Friendly Website From Day One" }
                : slug === "wordpress"
                  ? { href: "/blog/wordpress-seo", label: "WordPress SEO: The Complete Optimization Checklist for Business Websites" }
                  : slug === "shopify"
                    ? { href: "/blog/shopify-seo", label: "Shopify SEO: How to Get More Organic Traffic Without Paying for Every Click" }
                    : slug === "performance-marketing"
                      ? { href: "/blog/performance-marketing", label: "Performance Marketing: Ads That Pay Back" }
          : slug === "custom-software"
            ? { href: "/blog/custom-software-development-cost-2026", label: "What Custom Software Actually Costs in 2026" }
                        : slug === "app-development"
                          ? { href: "/blog/custom-software-development-cost-2026", label: "What Custom Software Actually Costs in 2026" }
                      : { href: "/blog/technical-seo-checklist-for-websites", label: "Technical SEO Checklist: 30 Things Every Website Should Get Right" };
  const relatedCategories: Record<string, string[]> = {
    seo: ["SEO"],
    "local-seo": ["Local SEO", "SEO"],
    "google-ads": ["Paid Ads"],
    "meta-ads": ["Paid Ads"],
    "performance-marketing": ["Paid Ads", "SEO"],
    "ai-automation": ["AI SEO", "SEO"],
    "web-development": ["Web Development", "SEO"],
    wordpress: ["Web Development", "SEO"],
    shopify: ["Web Development", "SEO"],
    "custom-software": ["Web Development"],
    "app-development": ["Web Development"],
  };
  const relatedPosts = [
    relatedPost,
    ...blogPosts
      .filter(
        (p) =>
          (relatedCategories[slug] ?? ["SEO"]).includes(p.category) &&
          `/blog/${p.slug}` !== relatedPost.href,
      )
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      .slice(0, 2)
      .map((p) => ({ href: `/blog/${p.slug}`, label: p.title })),
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <JsonLd data={buildServiceJsonLd(service.name, detail.metaDescription, slug)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${slug}` },
        ])}
      />
            <JsonLd data={howToLd} />
<JsonLd data={buildFaqPageJsonLd(service.faqs.map((f) => ({ question: f.q, answer: f.a })))} />      
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      />

      {/* Hero */}
      <header className="mt-8 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-pine">Service</p>
        <h1 className="mt-4 text-4xl font-black leading-[1.06] tracking-tight text-ink md:text-6xl">
          {detail.h1.split(detail.h1Highlight).map((part, index) => (
                <Fragment key={index}>
                  {index > 0 && (
                                    <span className="bg-gradient-to-r from-pine-bright via-pine to-gold bg-clip-text text-transparent">
                                      {detail.h1Highlight}</span>
                                  )}
                  {part}
                </Fragment>
              ))}
        </h1>
        <p className="mt-4 text-2xl font-black leading-tight tracking-tight text-ink md:text-3xl">{service.tagline}</p>
        {detail.introLinks && detail.introLinks.length > 0 && (
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">
          {detail.introLinks.map((link, index) => (
            <span key={link.href}>
              {index > 0 ? " " : null}
              {link.prefix}
              <Link href={link.href} prefetch={false} className="font-semibold text-neutral-900 underline">
                {link.anchor}
              </Link>
              {link.suffix}
            </span>
          ))}
        </p>
      )}
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">{service.problem}</p>
      {detail.snippet && (
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">
        {detail.snippet}
    </p>
      )}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/contact" prefetch={false}
            className="rounded-lg bg-neutral-900 px-8 py-3.5 text-center font-semibold text-white transition hover:bg-neutral-700"
          >
            Discuss this service
          </Link>
          <Link
            href="/work" prefetch={false}
            className="rounded-lg border border-neutral-300 px-8 py-3.5 text-center font-semibold text-neutral-900 transition hover:border-neutral-900"
          >
            See related work
          </Link>
        </div>
        {detail.heroLinks && detail.heroLinks.length > 0 && (
        <p className="mt-6 text-base leading-relaxed text-neutral-700">
          {detail.heroLinks.map((link, index) => (
            <span key={link.href}>
              {index > 0 ? " " : null}
              {link.prefix}
              <Link href={link.href} prefetch={false} className="font-semibold text-neutral-900 underline">
                {link.anchor}
              </Link>
              {link.suffix}
            </span>
          ))}
        </p>
      )}
      </header>

      {/* Problem */}
      <section aria-labelledby="problem-heading" className="mt-16 max-w-4xl">
        <h2 id="problem-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          {detail.problemsHeading ?? "The problem it solves"}
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {detail.problems.map((p) => (
            <div key={p.title} className="group rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-pine hover:bg-pine hover:text-white">
              <h3 className="text-lg font-bold text-neutral-900 transition group-hover:text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 transition group-hover:text-white">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Solution */}
      <section aria-labelledby="solution-heading" className="mt-16 max-w-4xl">
        <h2 id="solution-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          {detail.solutionHeading ?? "The solution"}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">{service.solution}</p>
      </section>

      {/* Included / deliverables */}
      <section aria-labelledby="included-heading" className="mt-16 max-w-4xl">
        <h2 id="included-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          What&apos;s included
          </h2>
        {detail.deliverablesLead && (
            <p className="mt-5 text-lg leading-relaxed text-neutral-700">{detail.deliverablesLead}</p>
          )}
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {service.deliverables.map((d) => (
            d.href ? (
              <li key={d.text}>
                <Link
                  href={d.href}
                  prefetch={false}
                  className="group flex h-full gap-3 rounded-2xl border border-transparent bg-neutral-50 p-5 text-neutral-700 transition hover:border-pine hover:bg-pine hover:text-white"
                >
                  <span aria-hidden="true" className="mt-0.5 font-bold text-neutral-900 transition group-hover:text-white">
                    ✓
                  </span>
                  <span className="leading-relaxed transition group-hover:text-white">{d.text}</span>
                </Link>
              </li>
            ) : (
              <li key={d.text} className="group flex gap-3 rounded-2xl bg-neutral-50 p-5 text-neutral-700 transition hover:bg-pine hover:text-white">
                <span aria-hidden="true" className="mt-0.5 font-bold text-neutral-900 transition group-hover:text-white">
                  ✓
                </span>
                <span className="leading-relaxed transition group-hover:text-white">{d.text}</span>
              </li>
            )
          ))}
        </ul>
      </section>

      {/* Strategy */}
      <section aria-labelledby="strategy-heading" className="mt-16 max-w-4xl">
        <h2 id="strategy-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          Strategy
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">{detail.strategy}</p>
        <ul className="mt-6 list-disc space-y-3 pl-6 text-neutral-700">
          {detail.strategyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="mt-16">
        <h2 id="process-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          Process
        </h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {detail.process.map((step, i) => (
            <li key={step.title}>
              <Link
                href="/process"
                prefetch={false}
                className="group block h-full rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-pine hover:bg-pine hover:text-white"
              >
                <span className="text-sm font-bold uppercase tracking-widest text-neutral-500 transition group-hover:text-white">
                  Step {i + 1}
                </span>
                <h3 className="mt-2 text-lg font-bold text-neutral-900 transition group-hover:text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700 transition group-hover:text-white">{step.description}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Technology */}
      <section aria-labelledby="tech-heading" className="mt-16 max-w-4xl">
        <h2 id="tech-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          Technology
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {service.technologies.map((t) => (
            <span
              key={t}
              className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Ideal client */}
      <section aria-labelledby="ideal-heading" className="group mt-16 max-w-4xl rounded-3xl bg-neutral-50 p-8 sm:p-10 transition hover:bg-pine">
        <h2 id="ideal-heading" className="text-3xl font-bold tracking-tight text-neutral-900 group-hover:text-white">
          Who this is for
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700 group-hover:text-white">{service.idealFor}</p>
      </section>

      {detail.serviceArea && (
        <section aria-labelledby="service-area-heading" className="mt-16 max-w-4xl">
          <h2 id="service-area-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
            {detail.serviceArea.heading}
          </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">
          {detail.serviceArea.text}
        </p>
      </section>
      )}
      
      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="mt-16 max-w-3xl">
        <h2 id="faq-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          {detail.faqHeading ?? "Frequently asked questions"}
        </h2>
        <div className="mt-8 divide-y divide-neutral-200">
          {service.faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="cursor-pointer list-none text-lg font-semibold text-neutral-900 marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  {faq.q}
                  <span aria-hidden="true" className="text-neutral-500 transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-neutral-700">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Related work */}
      {relatedProjects.length > 0 && (
        <section aria-labelledby="related-work-heading" className="mt-16">
          <h2 id="related-work-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
            Related work
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                prefetch={false}
                className="group flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 transition hover:-translate-y-1 hover:border-pine hover:bg-pine hover:text-white hover:shadow-xl"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-neutral-600 transition group-hover:text-white">
                  {p.industry}
                </p>
                <h3 className="mt-2 text-lg font-bold text-neutral-900 transition group-hover:text-white">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-700 transition group-hover:text-white">{p.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-neutral-900 transition group-hover:text-white">
                  Read case study <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Other services */}
      <section aria-labelledby="other-services-heading" className="mt-16">
        <h2 id="other-services-heading" className="text-2xl font-bold tracking-tight text-neutral-900">
          Other services
        </h2>
        <p className="mb-2 text-sm font-semibold text-neutral-900">Related reading</p>
        <ul className="mb-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-700">
          {relatedPosts.map((p) => (
            <li key={p.href}>
              <Link href={p.href} prefetch={false} className="font-semibold text-neutral-900 underline">{p.label}</Link>
            </li>
          ))}
        </ul><div className="mt-6 flex flex-wrap gap-3">
          {otherServices.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`} prefetch={false}
              className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:border-pine hover:bg-pine hover:text-white"
            >
              {s.name}
            </Link>
          ))}
          <Link
            href="/services" prefetch={false}
            className="rounded-full border border-neutral-900 bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
          >
            View all 11 services
          </Link>
        </div>
      </section>

      <div className="mt-20">
        <CtaBand
          title={detail.ctaTitle ?? `Ready to talk about ${service.name}?`}
          description={detail.ctaDescription ?? "Tell me about your goals and I'll reply with an honest assessment of what this service can — and can't — do for you."}
        />
      </div>
    </main>
  );
}
