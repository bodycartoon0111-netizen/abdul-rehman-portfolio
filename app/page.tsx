import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Container } from "@/components/ui/container";

import { SectionHeading } from "@/components/ui/section-heading";
import { JsonLd } from "@/components/seo/JsonLd";
import { services } from "@/data/services";
import {
  pageMetadata,
  buildLocalBusinessJsonLd,
    buildOfferCatalogJsonLd,
} from "@/lib/seo";
import { HeroVisual } from "@/components/hero/HeroVisual";
import TrustStrip from "@/components/sections/TrustStrip";
const ValueProps = dynamic(() => import("@/components/sections/ValueProps"));
const ServicesExplorer = dynamic(() => import("@/components/sections/ServicesExplorer"));
const SelectedWork = dynamic(() => import("@/components/sections/SelectedWork"));
const IndustryExplorer = dynamic(() => import("@/components/sections/IndustryExplorer"));
const ProcessSection = dynamic(() => import("@/components/sections/ProcessSection"));
import ProofSection from "@/components/sections/ProofSection";
const FaqSection = dynamic(() => import("@/components/sections/FaqSection"));
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  ...pageMetadata(
    "SEO, Performance Marketing & Web Development",
    "Abdul Rehman is a freelance SEO specialist in Lahore working worldwide: technical and local SEO, Google & Meta Ads, fast websites and AI automation, measured by enquiries.",
    "/",
    undefined,
    "Freelance SEO Specialist | Abdul Rehman",
  ),
  title: {
    absolute: "Freelance SEO Specialist | Abdul Rehman",
  },
};

const highlights = [
  { k: "SEO", v: "Technical fixes, local search, content that answers real searches" },
  { k: "Google & Meta Ads", v: "Small budgets, counted by enquiries, not impressions" },
  { k: "Web development", v: "Fast Next.js sites with tracking built in" },
  { k: "AI automation", v: "WhatsApp and workflow automation that saves manual hours" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildLocalBusinessJsonLd()} />
            <JsonLd data={buildOfferCatalogJsonLd(services)} />

      {/* ── Hero ───────────────────────────────────────────────────── */}
            <section className="relative -mt-2 overflow-hidden bg-paper md:-mt-4">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-mint/50 blur-3xl" />
                                                        <Container className="relative grid gap-8 pb-6 pt-6 md:pb-8 md:pt-8 lg:grid-cols-2 lg:items-center">
                            <div><h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold md:text-5xl leading-[1.05] tracking-tight text-ink">
                                Freelance SEO Specialist
              </h1>
                                <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/85 md:text-base">I am Abdul Rehman, a freelance SEO specialist based in Lahore, working with businesses in Pakistan and abroad. I handle technical SEO, local SEO, ecommerce SEO, and AI search visibility myself, so you deal with the person doing the work, not an account manager. Message me on WhatsApp and tell me what your site needs.
                            </p>
                            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/85 md:text-base">Most businesses I talk to have the same three problems: Google doesn&apos;t show them, their ads bring clicks but no calls, or their website is too slow and untracked to tell what&apos;s working. I fix those in order — technical SEO and local search first, then content and links, with tracking set up from day one so every change is measured. Start with my <Link href="/services/seo">SEO services</Link>, or read how I check whether a site can be <Link href="/blog/how-to-rank-in-chatgpt">cited in ChatGPT answers</Link>.
                        
                            </p>
                            <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact" prefetch={false}
                  className="group inline-flex items-center gap-2 rounded-full bg-pine px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white transition-transform hover:scale-[1.03]"
                >
                  Get a Free SEO Audit
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-ink transition-colors hover:border-pine hover:text-pine"
                >
                  View my work
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
                            <dl className="mt-4 grid max-w-lg grid-cols-2 gap-4 sm:grid-cols-2">              
                {highlights.map((h) => (
                <div key={h.k} className="group rounded-2xl border border-line bg-white/70 p-3 transition-colors hover:border-pine hover:bg-pine">
      <dt className="text-sm font-extrabold text-ink group-hover:text-white">{h.k}</dt>
                          <dd className="mt-1 text-[13px] leading-snug text-ink/70 group-hover:text-white/80">{h.v}</dd>
                  </div>
                ))}
              </dl>
                                                </div>
          <div className="relative mt-4 md:mt-6">
            <div className="relative">
                              <HeroVisual className="h-[340px] md:h-[470px]" />
              <figure className="absolute -bottom-2 left-4 z-30 bg-transparent md:left-8">
                <Image
                  src="/images/abdul-rehman.webp"
                  alt="Portrait of Abdul Rehman"
                  width={384}
                  height={384}
                  priority
                  className="h-64 w-64 rounded-2xl object-cover drop-shadow-2xl md:h-80 md:w-80"
                />
                <figcaption className="mt-3 text-center text-sm font-extrabold uppercase tracking-[0.18em]">
                  <span className="text-pine">Abdul Rehman</span> <span className="text-gold">— Freelance SEO Specialist, Lahore</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      <TrustStrip />

      {/* ── Services ───────────────────────────────────────────────── */}
      <ServicesExplorer />

      {/* ── Value props ────────────────────────────────────────────── */}
      <ValueProps />

      {/* ── Case studies ───────────────────────────────────────────── */}
      <SelectedWork />

      {/* ── Industries served ──────────────────────────────────────── */}
      <IndustryExplorer />

      {/* ── Process highlights ─────────────────────────────────────── */}
      <ProcessSection />

      {/* ── Proof / credentials ────────────────────────────────────── */}
      <ProofSection />

      {/* ── Why hire a consultant ─────────────────────────────────── */}
      <section className="bg-surface py-16 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Why hire a consultant"
            title="Why hire one specialist instead of an agency?"
            lede="An agency hands your account down a chain of juniors. With me, the person you hire is the person doing the work."
            align="center"
          />
<p className="mx-auto mt-8 max-w-2xl text-center text-lg leading-relaxed text-muted text-pretty">The work is practical: technical fixes so Google can crawl the site, pages that answer what customers actually search, and local search set up properly — Google Business Profile included. My <Link href="/blog/google-business-profile-pakistan">Google Business Profile guide for Pakistan</Link> shows the steps I follow.</p>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-muted text-pretty">You can explore the full scope of my <Link href="/services/seo">SEO services in Lahore</Link> or work through the <Link href="/blog/technical-seo-checklist-for-websites">technical SEO checklist</Link> before we talk. If you need enquiries faster than organic search can deliver them, I also run <Link href="/services/google-ads">Google Ads management in Lahore</Link> and <Link href="/services/meta-ads">Meta Ads management in Lahore</Link>, measured by enquiries rather than clicks.
          </p>
    <div className="mt-14 grid gap-4 md:grid-cols-3">
            <Link href="/about" className="block group rounded-2xl border border-line bg-paper p-7 transition-colors hover:border-pine hover:bg-pine">
              <h3 className="text-xl font-extrabold text-ink group-hover:text-white">Direct access, full accountability</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/80 group-hover:text-white/85">
                You work directly with <span className="font-semibold underline decoration-neutral-300 underline-offset-2 transition group-hover:text-white group-hover:decoration-white/70">the person doing the work</span> — no account managers, no hand-offs, and no one else to blame when results stall.
              </p>
                </Link>
            <Link href="/services" className="block group rounded-2xl border border-line bg-paper p-7 transition-colors hover:border-pine hover:bg-pine">
              <h3 className="text-xl font-extrabold text-ink group-hover:text-white">Strategy + code from the same person</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/80 group-hover:text-white/85">
                <span className="font-semibold underline decoration-neutral-300 underline-offset-2 transition group-hover:text-white group-hover:decoration-white/70">SEO, ads and the website</span> are planned and built by the same person, so the strategy never gets lost between a marketer and a developer.
              </p>
            </Link>
            <Link href="/contact" className="block group rounded-2xl border border-line bg-paper p-7 transition-colors hover:border-pine hover:bg-pine">
              <h3 className="text-xl font-extrabold text-ink group-hover:text-white">Clear scope, no lock-in</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/80 group-hover:text-white/85">
                <span className="font-semibold underline decoration-neutral-300 underline-offset-2 transition group-hover:text-white group-hover:decoration-white/70">Clear scope and plain reporting</span>, with no long contract tying you down. You stay because the work performs — not because you have to.
              </p>
            </Link>
          </div>
        </Container>
      </section>

      {/* ── Service areas ──────────────────────────────────────────── */}
      <section className="bg-paper py-16 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Where I work"
            title="Based in Lahore, working worldwide"
            lede="Lahore is home — I meet clients here in person. Most of my work is remote: businesses across Pakistan (Karachi, Islamabad, Rawalpindi, Faisalabad, Multan) and clients worldwide who want one specialist across SEO, ads and their website."
            align="center"
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-muted text-pretty">Consultation available in English and Roman Urdu. Schools and training institutes get the same treatment — see how I approach <Link href="/industries/education">marketing for education businesses</Link>.</p>
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-20">
  <Container>
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="h2 mt-4 text-balance">Free SEO Audit — See Where You Rank Today</h2>
      <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted text-pretty">Tell us your website and your target keyword. I'll check where you rank today, list the first 3 fixes, and send it to you — free, no obligation, no sales call unless you ask for one. And because buyers now ask AI tools as well as Google, I also check whether your pages can be cited there — my guide to <Link href="/blog/how-to-rank-in-chatgpt">ranking in ChatGPT answers</Link> explains what I look for.</p>
      <div className="mt-8">
        <Link href="/contact" className="group inline-flex items-center gap-2 rounded-full bg-pine px-7 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-white transition-transform hover:scale-[1.03]">Get My Free Audit</Link>
      </div>
    </div>
  </Container>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────── */}
      <FaqSection />

      {/* ── CTA ────────────────────────────────────────────────────── */}
      <CtaBanner />

      {/* ── Bottom credit ──────────────────────────────────────────── */}
      <div className="border-t border-line py-6 text-center text-sm text-muted">
        <Container>
          <p>
            Built by{" "}
            <Link href="/about" className="font-semibold text-pine hover:underline">
              Abdul Rehman
            </Link>{" "}
            — SEO, performance marketing &amp; web development.
          </p>
          <p className="mt-2">
            <Link href="/sitemap.xml" className="hover:underline">
              Sitemap
            </Link>
            {" · "}
            <Link href="/robots.txt" className="hover:underline">
              Robots
            </Link>
          </p>
        </Container>
      </div>
    </>
  );
}
