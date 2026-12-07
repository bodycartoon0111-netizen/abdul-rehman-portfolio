import type { Metadata } from "next";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import { absoluteUrl, BRAND_NAME, buildBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: { absolute: "Disclaimer | Abdul Rehman SEO Specialist Lahore, Pakistan" },
  description: "Disclaimer: general information on this site is not professional advice and results vary. Case studies describe past work — no promise of future results.",
  alternates: { canonical: "/disclaimer" },
  openGraph: {
    siteName: BRAND_NAME,
    title: "Disclaimer | Abdul Rehman SEO Specialist Lahore, Pakistan",
    description: "Disclaimer: general information on this site is not professional advice and results vary. Case studies describe past work — no promise of future results.",
    type: "website",
    url: absoluteUrl("/disclaimer"),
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
    title: "Disclaimer | Abdul Rehman SEO Specialist Lahore, Pakistan",
    description: "Disclaimer: general information on this site is not professional advice and results vary. Case studies describe past work — no promise of future results.",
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

export default function DisclaimerPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
        <JsonLd
            data={buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Disclaimer", path: "/disclaimer" },
          ])}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]} />
      <h1 className="mt-8 text-4xl font-bold tracking-tight text-neutral-900">Disclaimer</h1>
      <p className="mt-2 text-sm text-neutral-600">Last updated: October 2026</p>

      <div className="mt-8 space-y-8 leading-relaxed text-neutral-700">
        <section>
          <h2 className="text-xl font-bold text-neutral-900">General information, not advice</h2>
          <p className="mt-3">
            Everything published on this site — including service descriptions, case studies,
            and blog articles — is general information based on my professional experience. It
            is not legal, financial, tax, or business advice, and it is not a substitute for
            advice tailored to your situation.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-neutral-900">Results vary</h2>
          <p className="mt-3">
            Marketing and development outcomes depend on many factors: your market, budget,
            timing, existing assets, and execution. Nothing on this site promises or guarantees
            specific results such as rankings, traffic, leads, or revenue. Any case study
            describes what was done on that project, not what will happen on yours.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-neutral-900">External links</h2>
          <p className="mt-3">
            Links to live client websites and third-party tools are provided for reference. I
            do not control those sites and am not responsible for their content, availability,
            or practices.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-neutral-900">Accuracy</h2>
          <p className="mt-3">
            I make a genuine effort to keep this site accurate and current, but information can
            become outdated — especially anything about third-party platforms and their
            policies. If you spot an error, let me know and I will correct it.
          </p>
        </section>
      </div>
    </main>
  );
}
