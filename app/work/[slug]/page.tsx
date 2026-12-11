import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { getProjectDetail } from "@/data/project-details";
import { services } from "@/data/services";
import { absoluteUrl, BRAND_NAME, buildBreadcrumbJsonLd, buildPersonJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import CtaBand from "@/components/sections/CtaBand";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const detail = getProjectDetail(slug);
  if (!detail) return {};
  return {
    title: { absolute: detail.metaTitle },
    description: detail.metaDescription,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      siteName: BRAND_NAME,
      title: detail.metaTitle,
      description: detail.metaDescription,
      type: "article",
      url: absoluteUrl(`/work/${slug}`),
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

const serviceLinkBySlug: Record<string, { prefix: string; anchor: string; href: string; suffix: string }> = { "ecofold-packaging": { prefix: "Store work like this sits inside my ", anchor: "Shopify development", href: "/services/shopify", suffix: " service.", }, zproperty: { prefix: "Listings platforms like this are ", anchor: "web development", href: "/services/web-development", suffix: " work first, SEO second.", }, "calculadora-matematica": { prefix: "Tools like this are ", anchor: "web development", href: "/services/web-development", suffix: " builds — fast pages people can actually use.", }, avexent: { prefix: "Workflow work like this sits inside my ", anchor: "AI automation", href: "/services/ai-automation", suffix: " service.", }, "digital-clause": { prefix: "Visibility work like this is my ", anchor: "SEO services in Lahore", href: "/services/seo", suffix: " in practice.", }, thekedar: { prefix: "Local work like this sits inside my ", anchor: "local SEO services in Lahore", href: "/services/local-seo", suffix: ".", }, };
export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const detail = getProjectDetail(slug);
  if (!project || !detail) notFound();

  const serviceLinks = project.services
    .map((ss) => services.find((s) => s.name === ss))
    .filter((s): s is (typeof services)[number] => Boolean(s));

  const relatedProjects = projects
    .filter(
      (p) =>
        p.slug !== project.slug &&
        p.services.some((s) => project.services.includes(s))
    )
    .slice(0, 3);

  const creativeWorkLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": absoluteUrl(`/work/${project.slug}`),
    name: project.name,
    description: detail.metaDescription,
    url: absoluteUrl(`/work/${project.slug}`),
    author: buildPersonJsonLd(),
    about: project.industry,
  };

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <JsonLd data={creativeWorkLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.name, path: `/work/${project.slug}` },
        ])}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Work", href: "/work" },
          { label: project.name },
        ]}
      />

      {/* Hero */}
      <header className="mt-8 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-pine">
          Case study — {project.industry}
        </p>
        <h1 className="mt-4 text-4xl font-black leading-[1.06] tracking-tight text-ink md:text-6xl">
          {project.name}
        </h1>
        <p className="mt-4 text-2xl font-black leading-tight tracking-tight text-ink md:text-3xl">{project.tagline}</p>
        {project.url && (
      <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-8 py-3.5 font-semibold text-white transition hover:bg-neutral-700"
        >
          Visit live website <span aria-hidden="true">↗</span>
        </a>
                )}
      </header>

      {/* Snapshot */}
      <section aria-labelledby="snapshot-heading" className="mt-14">
        <h2 id="snapshot-heading" className="text-2xl font-bold tracking-tight text-neutral-900">
          Project snapshot
        </h2>
        <dl className="group mt-6 grid gap-6 rounded-2xl bg-neutral-50 p-8 transition-colors hover:bg-pine sm:grid-cols-2 lg:grid-cols-4"><div><dt className="text-xs font-semibold uppercase tracking-widest text-neutral-600 transition group-hover:text-white/85">What was built</dt><dd className="mt-2 font-semibold text-neutral-900 transition group-hover:text-white">{project.tagline}</dd></div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-widest text-neutral-600 transition group-hover:text-white/85">Industry</dt>
            <dd className="mt-2 font-semibold text-neutral-900 transition group-hover:text-white">{project.industry}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-widest text-neutral-600 transition group-hover:text-white/85">Services</dt>
            <dd className="mt-2 font-semibold text-neutral-900 transition group-hover:text-white">
              {serviceLinks.length > 0
                ? serviceLinks.map((s, i) => (
                    <span key={s.slug}>
                      {i > 0 && ", "}
                      <Link href={`/services/${s.slug}`} className="underline decoration-neutral-300 underline-offset-2 transition hover:decoration-neutral-900">
                        {s.name}
                      </Link>
                    </span>
                  ))
                : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-widest text-neutral-600 transition group-hover:text-white/85">Technology</dt>
            <dd className="mt-2 font-semibold text-neutral-900 transition group-hover:text-white">{project.technologies.join(", ")}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-widest text-neutral-600 transition group-hover:text-white/85">Live link</dt>
            <dd className="mt-2 font-semibold text-neutral-900 transition group-hover:text-white">
        {project.url ? (
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="break-all underline decoration-neutral-300 underline-offset-2 transition hover:decoration-neutral-900">
                {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
                            ) : (
                              "—"
                            )}
            </dd>
          </div>
        </dl>
      </section>

      {/* Challenge */}
      <section aria-labelledby="challenge-heading" className="mt-14 max-w-4xl">
        <h2 id="challenge-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          The challenge
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">{project.challenge}</p>
      </section>

      {/* Strategy */}
      <section aria-labelledby="strategy-heading" className="mt-14 max-w-4xl">
        <h2 id="strategy-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          Strategy
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">{project.solution}</p>
      </section>

      {/* Implementation */}
      <section aria-labelledby="implementation-heading" className="mt-14 max-w-4xl">
        <h2 id="implementation-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          Implementation
        </h2>
        <ol className="mt-6 space-y-4">
          {detail.implementation.map((step, i) => (
            <li key={step.slice(0, 40)} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="leading-relaxed text-neutral-700">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {serviceLinkBySlug[slug] && (<p className="mt-6 max-w-4xl leading-relaxed text-neutral-700">{serviceLinkBySlug[slug].prefix}<Link href={serviceLinkBySlug[slug].href} className="font-semibold text-neutral-900 underline">{serviceLinkBySlug[slug].anchor}</Link>{serviceLinkBySlug[slug].suffix}</p>)}
      {/* Technology */}
      <section aria-labelledby="technology-heading" className="mt-14 max-w-4xl">
        <h2 id="technology-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          Technology
        </h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.technologies.map((t) => (
            <span key={t} className="cursor-default rounded-full border border-line bg-mint/40 px-4 py-2 text-sm font-medium text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-pine hover:bg-pine hover:text-white hover:shadow-[0_6px_16px_-6px_rgba(30,58,46,0.5)]">
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Design decisions */}
      <section aria-labelledby="design-heading" className="mt-14 max-w-4xl">
        <h2 id="design-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          Design decisions
        </h2>
        <ul className="mt-6 space-y-4">
          {detail.designDecisions.map((d) => (
            <li key={d.slice(0, 40)} className="flex gap-3 text-neutral-700">
              <span aria-hidden="true" className="mt-1 font-bold text-neutral-900">→</span>
              <span className="leading-relaxed">{d}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Outcome — truthful, no invented numbers */}
      <section aria-labelledby="outcome-heading" className="group mt-14 max-w-4xl rounded-3xl bg-neutral-50 p-8 sm:p-10 transition-colors hover:bg-pine">
        <h2 id="outcome-heading" className="text-3xl font-bold tracking-tight text-neutral-900 group-hover:text-white">
          Outcome
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700 group-hover:text-white/85">{project.outcome}</p> <p className="mt-4 text-lg leading-relaxed text-neutral-700 group-hover:text-white/85">Results available on request. Traffic, ranking and conversion figures are not published here.</p>
      </section>

      {/* Live website button */}
      {project.url && (
      <div className="mt-14 text-center">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-10 py-4 text-lg font-semibold text-white transition hover:bg-neutral-700"
        >
          Visit {project.name} live <span aria-hidden="true">↗</span>
        </a>
      </div>
            )}

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-16">
          <h2 id="related-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
            Related projects
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="group flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 transition hover:-translate-y-1 hover:border-pine hover:bg-pine hover:text-white hover:shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-neutral-600 transition group-hover:text-white/85">{p.industry}</p>
                <h3 className="mt-2 text-lg font-bold text-neutral-900 transition group-hover:text-white group-hover:underline">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700 transition group-hover:text-white">{p.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-neutral-900 transition group-hover:text-white">
                  Read case study <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-20">
        <CtaBand
          title="Building something in this space?"
          description="If your project looks anything like this one, I'd like to hear about it. Tell me your goals and I'll reply with an honest plan."
        />
      </div>
    </main>
  );
}
