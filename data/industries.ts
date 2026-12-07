import type { Industry } from "@/types";

/**
 * The 6 industries served. recommendedServices reference slugs in
 * data/services.ts; relatedProject references a slug in data/projects.ts
 * (empty string where no dedicated project exists yet).
 */
export const industries: Industry[] = [
  {
    slug: "ecommerce",
    name: "E-commerce",
    problem:
      "Ad costs keep rising while generic stores convert a fraction of their traffic. Slow pages, weak product content, and blind tracking turn paid clicks into expensive bounces.",
    recommendedServices: [
      "shopify",
      "web-development",
      "seo",
      "performance-marketing",
      "meta-ads",
    ],
    solution:
      "A fast, conversion-tuned storefront, SEO that captures buying-intent searches, and paid campaigns managed against profit — so every channel knows what the others are doing.",
    relatedProject: "ecofold-packaging",
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    problem:
      "Listings get buried, portals take the margin, and enquiries arrive through forms nobody answers fast enough. Trust is the product — and most sites don't sell it.",
    recommendedServices: ["web-development", "seo", "google-ads", "meta-ads"],
    solution:
      "Your own listings platform with instant-contact paths like WhatsApp, local SEO that captures 'near me' intent, and ads aimed at serious buyers — not browsers.",
    relatedProject: "zproperty",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    problem:
      "Patients choose providers they trust before they ever call. Thin websites, no reviews strategy, and invisible local search presence hand appointments to competitors.",
    recommendedServices: ["seo", "web-development", "google-ads"],
    solution:
      "Authoritative, patient-friendly content, local SEO that wins the map pack, and a website that answers questions and books appointments without friction.",
    relatedProject: "",
  },
  {
        slug: "home-services",
        name: "Home Services",
        problem:
                "Work arrives by word of mouth and by chance, with quiet weeks in between. A plumber or electrician with no steady stream of local enquiries cannot plan, hire or grow — and that is the gap local SEO for plumbers and SEO for contractors are meant to close. The same gap faces other trades too: SEO for pest control companies, local SEO for moving companies and SEO for painting companies all start from the same place — being found first when a homeowner nearby needs help.",
        recommendedServices: ["local-seo", "seo", "web-development"],
        solution:
                "Service and area pages for every trade and neighbourhood, a complete Google Business Profile with honest reviews, and a monthly report in plain language — so the phone rings from nearby homeowners, not just word of mouth.",
        relatedProject: "",
  },
  {
    slug: "saas-startups",
    name: "SaaS",
    problem:
      "Paid acquisition gets expensive fast, and feature-led marketing doesn't explain why anyone should switch. Organic growth needs content and tools that rank — not a blog nobody reads.",
    recommendedServices: [
      "web-development",
      "seo",
      "performance-marketing",
      "ai-automation",
    ],
    solution:
      "SEO-driven tool and content pages that capture problem-aware searches, a site optimized for trial signups, and automation that nurtures trials into customers.",
    relatedProject: "calculadora-matematica",
  },
  {
    slug: "education",
    name: "Education",
    problem:
      "Students and parents compare options online long before enrolling. Institutions with weak search presence and clunky admissions pages lose to whoever communicates better.",
    recommendedServices: ["web-development", "seo", "ai-automation"],
    solution:
      "Search-visible program and resource pages, a frictionless enquiry and admissions flow, and automated follow-up so no prospective student goes cold.",
    relatedProject: "calculadora-matematica",
  },
];

export const industriesBySlug: Record<string, Industry> = Object.fromEntries(
  industries.map((i) => [i.slug, i]),
);
