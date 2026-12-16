import type { Metadata } from "next";
import Link from "next/link";
import {
  absoluteUrl,
  BRAND_NAME,
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import CtaBand from "@/components/sections/CtaBand";

const TITLE = "Technical SEO Services | Crawl, Speed & Indexing Fixes — Abdul Rehman";
const DESCRIPTION =
  "Pages Google cannot crawl cannot rank. I find and fix crawl, indexing, speed and structure faults on your site, then verify every change with before-and-after measurements.";
const SLUG = "technical-seo";
const NAME = "Technical SEO";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `/services/${SLUG}` },
  openGraph: {
    siteName: BRAND_NAME,
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: absoluteUrl(`/services/${SLUG}`),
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
    title: TITLE,
    description: DESCRIPTION,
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

const problems = [
  {
    title: "Pages search engines cannot reach",
    description:
      "Important service pages sit behind broken links, blocked resources or JavaScript that crawlers cannot follow. If a page cannot be reached, it cannot rank, however good its content is.",
  },
  {
    title: "Slow pages on real mobile connections",
    description:
      "Heavy images, unneeded scripts and slow servers make pages drag on the phones most customers in Pakistan actually use. Slow pages lose visitors and rankings at the same time.",
  },
  {
    title: "Structure that tells search engines nothing",
    description:
      "Missing headings, vague titles and no schema leave search engines guessing what a page is about. Guesswork rarely ends in a first-page ranking.",
  },
];

const deliverables = [
  "Full technical crawl and indexation review, with crawl blocks, orphan pages and redirect chains listed.",
  "Internal linking repair, so every important page is reachable within a few clicks of the homepage.",
  "Speed optimization for key pages, including image, script and server-side improvements that show in the measurements. For a shop, product and checkout pages are measured first, because a slow product page costs a sale.",
  "Core Web Vitals assessment and fixes for loading, interactivity and visual stability — whether the page arrives fast, reacts when tapped, and does not jump around while loading.",
  "Mobile usability checks, covering the layouts and tap targets customers actually use, checked on real phones and not just in a desktop simulator.",
  "Structured data and schema setup for services, locations and articles — a label in the code that states plainly what a page is, so Google does not have to guess.",
  "Sitemap, robots and canonical configuration, so search engines spend their crawl attention on the pages that matter, not on filters and duplicates. A canonical tag says which of several similar URLs is the one that counts; when it points at the wrong page, the right page disappears.",
  "A post-fix verification report, showing the before-and-after measurements for every change made.",
];

const strategyPoints = [
  "Fix what blocks crawling before anything else, because hidden pages cannot rank.",
  "Spend crawl attention on the pages that bring enquiries, not on filters, tags and duplicates — the same rule, applied where the money is.",
  "Measure speed on real mobile conditions, not only on a fast office connection — on the connections and handsets customers actually use.",
  "Use schema to state plainly what each page is, instead of leaving search engines to guess.",
  "Verify every fix after it is made, and keep the evidence, so the improvement is proven rather than assumed.",
];

const processSteps = [
  {
    title: "Crawl and baseline",
    description:
      "The site is crawled the way a search engine does and the current measurements are recorded — what is indexed, what is blocked, and how key pages measure — so every later improvement can be compared against them.",
  },
  {
    title: "Prioritise the faults",
    description:
      "Faults are ordered by damage: crawl blocks and broken links first, because they hide whole pages; then indexation faults — canonicals, redirects, duplicates; then speed; then structure. The reasoning is written down, not just the list.",
  },
  {
    title: "Fix on the site",
    description:
      "The agreed fixes are made directly on the site, whether that means code, configuration or content structure, with each change logged. Rendering and JavaScript issues are checked against what Google actually renders, not just what the browser shows you.",
  },
  {
    title: "Verify and report",
    description:
      "The site is crawled and measured again, and you receive a report showing what changed, what improved, and what — if anything — still needs attention.",
  },
];

export default function TechnicalSeoPage() {
  const howToLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How Technical SEO works",
    description: DESCRIPTION,
    step: processSteps.map((step) => ({
      "@type": "HowToStep",
      name: step.title,
      text: step.description,
    })),
  };

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <JsonLd data={buildServiceJsonLd(NAME, DESCRIPTION, SLUG)} />
      <JsonLd data={howToLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: NAME, path: `/services/${SLUG}` },
        ])}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: NAME },
        ]}
      />

      {/* Hero */}
      <header className="mt-8 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-pine">Service</p>
        <h1 className="mt-4 text-4xl font-black leading-[1.06] tracking-tight text-ink md:text-6xl">
          <span className="bg-gradient-to-r from-pine-bright via-pine to-gold bg-clip-text text-transparent">
            Technical SEO
          </span>{" "}
          that fixes what search engines cannot reach
        </h1>
        <p className="mt-4 text-2xl font-black leading-tight tracking-tight text-ink md:text-3xl">Crawlable, fast, structured — so your content ranks.</p>
        <p className="mt-4 text-xl font-medium text-neutral-700">
          I fix the foundations first — crawl, speed and structure — so the content and links you already have can do their job.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">
          Technical SEO is the engineering side of the wider{" "}
          <Link href="/services/seo" className="font-semibold text-neutral-900 underline">
            SEO services in Lahore
          </Link>{" "}
          I offer. If your pages are good but Google barely shows them, the problem is often underneath the content. A page Google cannot crawl cannot rank. A page that loads slowly on a customer's phone loses the visitor before your words get a chance. I find those faults, fix them on the site itself, and then measure again so you can see what changed. You work with me directly — Abdul Rehman, freelance SEO specialist in Lahore, working with businesses in Pakistan and worldwide. The person who finds the faults is the person who fixes them.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">
          Many websites are built to look good and never checked for the things search engines care about. Pages load slowly on the mobile connections most customers use, important pages sit behind broken links or JavaScript that hides content until a script runs, and search engines are left to guess what each page is about. The owner sees a finished website; Google sees a maze. This work clears that maze, page by page, until the site is easy to crawl, quick to load and simple to understand. Most of your customers meet you on a phone first, so the phone experience has to be right — speed is half of this work, and <Link href="/blog/fast-website-seo-nextjs" className="font-semibold text-neutral-900 underline">fast website SEO</Link> explains how I approach it.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="rounded-lg bg-neutral-900 px-8 py-3.5 text-center font-semibold text-white transition hover:bg-neutral-700"
          >
            Discuss this service
          </Link>
          <Link
            href="/work"
            className="rounded-lg border border-neutral-300 px-8 py-3.5 text-center font-semibold text-neutral-900 transition hover:border-neutral-900"
          >
            See related work
          </Link>
        </div>
        <p className="mt-6 text-base leading-relaxed text-neutral-700">
          Most technical work starts with an{" "}
          <Link href="/services/seo-audit" className="font-semibold text-neutral-900 underline">
            SEO audit
          </Link>, which finds and ranks the faults before any fixing begins.
        </p>
      </header>

      {/* Problem */}
      <section aria-labelledby="problem-heading" className="mt-16 max-w-4xl">
        <h2 id="problem-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          The problem it solves
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {problems.map((p) => (
            <div key={p.title} className="group rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-pine hover:bg-pine">
              <h3 className="text-lg font-bold text-neutral-900 group-hover:text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 group-hover:text-white/85">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Solution */}
      <section aria-labelledby="solution-heading" className="mt-16 max-w-4xl">
        <h2 id="solution-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          The solution
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">
          The work is methodical rather than dramatic. It begins with a crawl of the live site and a check of what is actually indexed — crawl blocks, orphan pages and the redirect chains that hide whole pages. From there the fixes are ordered by impact: crawl blocks and broken internal links first; then indexation faults; then speed; then structure — headings, titles, internal links and schema. Moving domains, changing platform or rebuilding a site is where rankings are most often lost quietly, so if a move is planned, the redirect map and URL inventory are prepared before launch and checked after, page by page for the URLs that earn. Every change is made on the site itself, not just recommended in a document, and every change is checked after it is made.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">
          Speed deserves a word of its own. Mobile connections vary, handsets vary, and a page that loads in two seconds on a fast office connection can take far longer on the connection a customer actually has. Speed is measured on the pages that matter: the heaviest culprits — usually images, third-party scripts and unneeded code — are trimmed until the measurements improve. Loading, interactivity and visual stability are checked together, because a page that jumps around while it loads is a page visitors leave. For a shop, product and checkout pages get measured first, because that is where a slow load costs a sale.
        </p>
      </section>

      {/* Included / deliverables */}
      <section aria-labelledby="included-heading" className="mt-16 max-w-4xl">
        <h2 id="included-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          What is included
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">
          The fixes are made on the site itself, and the work below is all included. Each item is verified after it is done, so the report shows measurements rather than promises.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {deliverables.map((d) => (
            <li key={d} className="group flex gap-3 rounded-2xl bg-neutral-50 p-5 text-neutral-700 transition-colors hover:bg-pine group-hover:text-white">
              <span aria-hidden="true" className="mt-0.5 font-bold text-neutral-900 group-hover:text-white">✓</span>
              <span className="leading-relaxed">{d}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Strategy */}
      <section aria-labelledby="strategy-heading" className="mt-16 max-w-4xl">
        <h2 id="strategy-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          Strategy
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">
          The strategy is to treat the site as a search engine sees it, not as its owner sees it. That means starting with access and ending with proof. A page that cannot be crawled is fixed before a page that merely needs a better title, because the first problem hides the page entirely while the second only weakens it. That order holds whatever the site is built on — the work starts from the same crawl, then diverges where the platform demands it. The same order applies to speed: the heaviest pages are trimmed first, because they slow down the most visitors. And nothing is called finished until it has been measured again — a fix that has not been verified is only a guess.
        </p>
        <ul className="mt-6 list-disc space-y-3 pl-6 text-neutral-700">
          {strategyPoints.map((point) => (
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
          {processSteps.map((step, i) => (
            <li key={step.title} className="group rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-pine hover:bg-pine">
              <span className="text-sm font-bold uppercase tracking-widest text-neutral-500 group-hover:text-white/85">
                Step {i + 1}
              </span>
              <h3 className="mt-2 text-lg font-bold text-neutral-900 group-hover:text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 group-hover:text-white/85">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Ideal client */}
      <section aria-labelledby="ideal-heading" className="group mt-16 max-w-4xl rounded-3xl bg-neutral-50 p-8 sm:p-10 transition-colors hover:bg-pine">
        <h2 id="ideal-heading" className="text-3xl font-bold tracking-tight text-neutral-900 group-hover:text-white">
          Who this is for
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700 group-hover:text-white/85">
          This service is for owners whose content is fine but whose rankings are not; shops where product and checkout pages load slowly; sites that were redesigned and never recovered traffic; and anyone about to add lots of new pages on shaky foundations. If the words on your site are good but the rankings are not, the cause is usually technical, and this is the work that finds it. To start I need Search Console access and, for implementation, site or CMS access. If you only want the diagnosis first, that is the audit service linked above — this page is for getting the fixes done.
        </p>
      </section>

      {/* Service area */}
      <section aria-labelledby="service-area-heading" className="mt-16 max-w-4xl">
        <h2 id="service-area-heading" className="text-3xl font-bold tracking-tight text-neutral-900">
          Measured in real conditions
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">
          Many customers browse on mobile, on varied connections, and on handsets that are not the latest models — in Pakistan and in plenty of other markets too. A page that is merely fast on a desktop test can still be slow for the people it needs to reach. So speed is measured in the conditions customers actually experience, crawl and indexation are checked for the pages that earn, and fixes are prioritised for traffic the business can genuinely win. I am based in Lahore and work with businesses in Pakistan and worldwide; the technical checks do not change with the postcode, only the conditions they are measured in.
        </p>
      </section>

      {/* Other services */}
      <section aria-labelledby="other-services-heading" className="mt-16">
        <h2 id="other-services-heading" className="text-2xl font-bold tracking-tight text-neutral-900">
          Other services
        </h2>
        <p className="mb-2 text-sm leading-relaxed text-neutral-700">
          Related reading:{" "}
          <Link href="/blog/technical-seo-checklist-for-websites" className="font-semibold text-neutral-900 underline">
            Technical SEO Checklist: 30 Things Every Website Should Get Right
          </Link>
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/services/seo"
            className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:border-neutral-900 hover:text-neutral-900"
          >
            SEO
          </Link>
          <Link
            href="/services/seo-audit"
            className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:border-neutral-900 hover:text-neutral-900"
          >
            SEO Audit
          </Link>
          <Link
            href="/services/keyword-research"
            className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:border-neutral-900 hover:text-neutral-900"
          >
            Keyword Research
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-neutral-900 bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
          >
            View all services
          </Link>
        </div>
      </section>

      <div className="mt-20">
        <CtaBand
          title="Ready to talk about Technical SEO?"
          description="Tell me what your site is doing — pages not ranking, a slow store, a redesign that brought nothing — and I'll reply with an honest assessment of what technical work can and cannot do for it. No ranking promises; the measurements will speak."
        />
      </div>
    </main>
  );
}
