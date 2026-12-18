import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { getPostSlugs, getPostBySlug } from "@/data/blog";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  // Last-modified dates come from each page's data or its last edit, not
  // from "new Date()" on every build, so crawlers can trust lastmod.
  // 2026-10-08 is the site-launch date, kept as the fallback for pages
  // whose content has not changed since launch.
  const siteLastModified = new Date("2026-10-08");
  // Pages revised on 2026-12-06 (audit round 3: contact, work, homepage, services,
  // blog metadata and internal-link fixes).
  const modified20261206 = new Date("2026-12-06");
  // Project details last changed 2026-12-05 (Digital Clause wording, round 2; other projects 2026-11-27).
  const modified20261205 = new Date("2026-12-05");
    // Homepage, about, services hub, process, work and the 11 service pages
    // revised 2026-12-11 (keyword application + internal/external linking).
    // Bump this date whenever those pages are edited again.
    const modified20261211 = new Date("2026-12-11");
  const modified20261216 = new Date("2026-12-16");
  const modified20261218 = new Date("2026-12-18");
    // Blog index changes with every new post: derive from the newest
    // publishedAt so lastmod can never go stale.
    const blogLastModified = getPostSlugs()
      .map((slug) => getPostBySlug(slug)?.publishedAt)
      .filter((d): d is string => Boolean(d))
      .sort()
      .at(-1);

  const staticRoutes: {
    path: string;
    lastModified: Date;
    changeFrequency: "weekly" | "monthly" | "yearly";
    priority: number;
  }[] = [
    { path: "", lastModified: modified20261218, changeFrequency: "weekly", priority: 1 },
    { path: "/about", lastModified: modified20261211, changeFrequency: "monthly", priority: 0.7 },
    { path: "/services", lastModified: modified20261211, changeFrequency: "monthly", priority: 0.8 },
    // Granular service pages (standalone page.tsx files, not in data/services).
    { path: "/services/seo-audit", lastModified: modified20261216, changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/keyword-research", lastModified: modified20261206, changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/technical-seo", lastModified: modified20261216, changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/off-page-seo", lastModified: modified20261206, changeFrequency: "monthly", priority: 0.8 },
    // Industry pages (standalone page.tsx files).
    { path: "/industries/ecommerce", lastModified: modified20261206, changeFrequency: "monthly", priority: 0.7 },
    { path: "/industries/real-estate", lastModified: modified20261206, changeFrequency: "monthly", priority: 0.7 },
    { path: "/industries/healthcare", lastModified: modified20261206, changeFrequency: "monthly", priority: 0.7 },
    { path: "/industries/home-services", lastModified: modified20261206, changeFrequency: "monthly", priority: 0.7 },
    { path: "/industries/saas-startups", lastModified: modified20261206, changeFrequency: "monthly", priority: 0.7 },
    { path: "/industries/education", lastModified: modified20261206, changeFrequency: "monthly", priority: 0.7 },
    { path: "/process", lastModified: modified20261211, changeFrequency: "monthly", priority: 0.7 },
    { path: "/work", lastModified: modified20261211, changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog", lastModified: blogLastModified ? new Date(blogLastModified) : modified20261211, changeFrequency: "weekly", priority: 0.7 },
    { path: "/contact", lastModified: modified20261206, changeFrequency: "monthly", priority: 0.7 },
    { path: "/privacy", lastModified: modified20261206, changeFrequency: "yearly", priority: 0.2 },
    { path: "/terms", lastModified: modified20261206, changeFrequency: "yearly", priority: 0.2 },
    { path: "/disclaimer", lastModified: modified20261206, changeFrequency: "yearly", priority: 0.2 },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${base}${route.path || "/"}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // Service pages: last edited 2026-12-11 (keyword + linking batches).
  for (const s of services) {
    entries.push({
      url: `${base}/services/${s.slug}`,
      lastModified: ["seo", "local-seo"].includes(s.slug) ? modified20261216 : modified20261211,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  // Work pages: project details last changed 2026-12-05.
  for (const p of projects) {
    entries.push({
      url: `${base}/work/${p.slug}`,
      lastModified: modified20261205,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Blog posts: each post's own published/updated date. Monthly while the
  // post is fresh, then yearly once it is older than 90 days.
  for (const slug of getPostSlugs()) {
    const post = getPostBySlug(slug);
    const published = post?.publishedAt
      ? new Date(post.publishedAt)
      : siteLastModified;
    const lastModified = post?.updatedAt
      ? new Date(post.updatedAt)
      : published;
    const ageMs = Date.now() - published.getTime();
    entries.push({
      url: `${base}/blog/${slug}`,
      lastModified,
      changeFrequency: ageMs > 90 * 86_400_000 ? "yearly" : "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
