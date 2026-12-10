import type { Metadata } from "next";

/* ── Brand constants ─────────────────────────────────────────────── */
export const BRAND_NAME = "Abdul Rehman";
export const BRAND_EMAIL = "contact@abdulrehmantech.com";
export const BRAND_WHATSAPP = "+923714972789";
export const BRAND_WHATSAPP_LINK = "https://wa.me/923714972789";
export const SOCIAL_LINKEDIN = "https://www.linkedin.com/in/abdulrehman--asghar/";
export const SOCIAL_FACEBOOK =
  "https://www.facebook.com/abdulrehman.tech.service";
export const SOCIAL_INSTAGRAM =
  "https://www.instagram.com/abdulrehman.tech.service/";
export const SOCIAL_X = "https://x.com/abdulrehman_tec";
export const SOCIAL_PINTEREST = "https://www.pinterest.com/abdulrehmantechservice/";

/* ── URL helpers ─────────────────────────────────────────────────── */
export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const fallback = "https://abdulrehmantech.com";
  const base = raw && raw.length > 0 ? raw : fallback;
  return base.endsWith("/") ? base.slice(0, -1) : base;
}

export function absoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl()}${clean}`;
}

/* ── Shared metadata ─────────────────────────────────────────────── */
const TAGLINE =
  "Freelance SEO Specialist. Grow your business with SEO, Google & Meta Ads, websites and AI automation. Book a free SEO audit today.";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Freelance SEO Specialist | Abdul Rehman",
    template: "Abdul Rehman — %s",
  },
  description: TAGLINE,
    keywords: [
      "Freelance SEO Specialist",
      "SEO Services in Lahore",
      "SEO Expert Pakistan",
      "Digital Marketing Pakistan",
      "Google Ads Pakistan",
      "Meta Ads Pakistan",
      "Web Development Lahore",
      "AI Automation Pakistan",
      ], 
  robots: { index: true, follow: true },
  authors: [{ name: BRAND_NAME }],
  creator: BRAND_NAME,
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: "Freelance SEO Specialist | Abdul Rehman",
    description: TAGLINE,
    locale: "en_US",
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
    title: "Freelance SEO Specialist | Abdul Rehman",
    images: [
      {
          url: absoluteUrl("/images/og-default.jpg"),
        width: 1200,
        height: 630,
        alt: "Abdul Rehman - Freelance SEO Specialist",
      },
  ],
    description: TAGLINE,
  },
};

/** Page-level metadata helper with a title segment + optional overrides. */
export function pageMetadata(
  title: string,
  description: string = TAGLINE,
  path = "/", openGraphDescription?: string,
  openGraphTitle?: string,
): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${BRAND_NAME} — ${title}`;
  return {
    title,
    description,
        robots: { index: true, follow: true },
    keywords: [
      "Freelance SEO Specialist",
      "SEO Services in Lahore", 
      "SEO Expert Pakistan",
      "Digital Marketing Pakistan",
      "Google Ads Pakistan",
      "Meta Ads Pakistan",
      "Web Development Lahore",
      "AI Automation Pakistan",
    ],
    alternates: { canonical: url },
    openGraph: { type: "website",
      siteName: BRAND_NAME,
      title: openGraphTitle ?? fullTitle,
      description: openGraphDescription ?? description,
      locale: "en_US",
      url,
      images: [absoluteUrl("/opengraph-image")],
    },
    twitter: {
      card: "summary_large_image",
            site: "@abdulrehman_tec",
            creator: "@abdulrehman_tec",
      title: openGraphTitle ?? fullTitle,
      description: openGraphDescription ?? description,
      images: [absoluteUrl("/opengraph-image")],
    },
  };
}

/* ── JSON-LD builders (schema.org) ───────────────────────────────── */

function baseContext(): Record<string, unknown> {
  return { "@context": "https://schema.org" };
}

export function buildPersonJsonLd(): Record<string, unknown> {
  return {
    ...baseContext(),
    "@type": "Person",
    "@id": absoluteUrl("/#person"),
    name: BRAND_NAME,
    url: absoluteUrl("/"),
    image: absoluteUrl("/images/abdul-rehman.webp"),
        telephone: BRAND_WHATSAPP,
    email: BRAND_EMAIL,
    jobTitle: "SEO Specialist & Full-Stack Web Developer",
    description: TAGLINE,
    knowsAbout: [
      "Search Engine Optimization",
      "Digital Marketing",
      "Web Development",
      "Performance Marketing",
      "AI Automation",
      "Custom Software Development",
    ],
    sameAs: [SOCIAL_LINKEDIN, SOCIAL_FACEBOOK, SOCIAL_INSTAGRAM, SOCIAL_X, SOCIAL_PINTEREST],
  };
}

export function buildWebsiteJsonLd(): Record<string, unknown> {
  return {
    ...baseContext(),
    "@type": "WebSite",
    name: `${BRAND_NAME} — Portfolio`,
    alternateName: BRAND_NAME,
    url: absoluteUrl("/"),
    description: TAGLINE,
    inLanguage: "en",
        publisher: {
          "@type": "Organization",
          "@id": absoluteUrl("/#organization"),
          name: "AbdulRehman Tech",
          url: absoluteUrl("/"),
        },
        };
}


export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
): Record<string, unknown> {
  return {
    ...baseContext(),
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(
  name: string,
  description: string,
  slug: string,
  basePath = "/services",
): Record<string, unknown> {  return {
    ...baseContext(),
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(`${basePath}/${slug}`),
    provider: { ...buildPersonJsonLd(), email: BRAND_EMAIL },
    
    areaServed: "Worldwide",
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function buildFaqPageJsonLd(
  faqs: FaqEntry[],
): Record<string, unknown> {
  return {
    ...baseContext(),
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/* ── LocalBusiness + ProfessionalService (merged) ──────────────── */
/* Opening hours are Pakistan Standard Time (PKT, UTC+05:00), as confirmed
   by the owner. Coordinates are city-level for Lahore, Pakistan — they are
   not a street address (no street address is published). */
export function buildLocalBusinessJsonLd(
  pagePath = "/",
): Record<string, unknown> {
  return {
    ...baseContext(),
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": absoluteUrl("/#local-business"),
    name: "Abdul Rehman — Digital Growth Services",
        description: TAGLINE,
    url: absoluteUrl(pagePath),
        image: absoluteUrl("/images/abdul-rehman.webp"),
    telephone: BRAND_WHATSAPP,
    email: "contact@abdulrehmantech.com",
        contactPoint: { "@type": "ContactPoint", telephone: BRAND_WHATSAPP, email: BRAND_EMAIL, contactType: "customer service" },
    priceRange: "$$",
    currenciesAccepted: "PKR, USD",
    openingHoursSpecification: [
      {
        
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "23:00",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 31.5204,
      longitude: 74.3587,
    },
    areaServed: [
      "Lahore (DHA, Gulberg, Johar Town, Model Town, Bahria Town, Wapda Town, Cantt, Faisal Town)",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
      "Worldwide (remote)",
    ],
    sameAs: [SOCIAL_LINKEDIN, SOCIAL_FACEBOOK, SOCIAL_INSTAGRAM, SOCIAL_X, SOCIAL_PINTEREST],
  };
}


/** OfferCatalog of the site's services — name + description only, no prices. */
export function buildOfferCatalogJsonLd(
  services: Array<{ name: string; description: string; slug: string }>,
): Record<string, unknown> {
  return {
    ...baseContext(),
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        url: absoluteUrl(`/services/${service.slug}`),
      },
    })),
  };
}

/** Blog hub — a Blog with an ItemList of all blog posts. */
export function buildBlogJsonLd(
  posts: Array<{ slug: string; title: string; publishedAt?: string; updatedAt?: string; image?: string }>,
): Record<string, unknown> {
  return {
    ...baseContext(),
    "@type": "Blog",
    name: "Digital Marketing Blog",
    url: absoluteUrl("/blog"),
    description:
      "Practical notes on SEO, paid marketing, web development and AI automation from real project experience — checklists and mental models that work.",
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: BRAND_NAME,
      url: absoluteUrl("/"),
    },
    hasPart: {
      "@type": "ItemList",
      name: "Blog posts",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: absoluteUrl(`/blog/${post.slug}`),
        item: {
          "@type": "BlogPosting",
          url: absoluteUrl(`/blog/${post.slug}`),
          headline: post.title,
          name: post.title,
          ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
          ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
                    ...(post.image ? { image: absoluteUrl(post.image) } : {}),
        },
      })),
    },
  };
}
