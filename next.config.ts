import type { NextConfig } from "next";

// Project domains are LINKED (outbound), never hotlinked — but allow them
// here (with unoptimized images) so nothing breaks if an agent later
// references a remote screenshot.
const projectDomains = [
  "avexent.com",
  "calculadoramatematica.com",
  "ecofoldpackaging.com",
  "digitalclause.net",
  "thekedar.com.pk",
  "zproperty.pk",
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://partner.googleadservices.com https://tpc.googlesyndication.com https://www.googletagservices.com https://ep2.adtrafficquality.google; style-src 'self' 'unsafe-inline'; img-src 'self' data: https; font-src 'self' data:; connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://www.google.com https://stats.g.doubleclick.net https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://ep2.adtrafficquality.google; frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com https://ep2.adtrafficquality.google; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true, experimental: { optimizePackageImports: ["lucide-react", "framer-motion", "@react-three/drei"] },
  images: {
    remotePatterns: projectDomains.map((hostname) => ({
      protocol: "https",
      hostname,
      pathname: "/**",
    })),
    formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 2678400,    
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/blog/freelance-seo-specialist-pakistan",
        destination: "/blog/freelance-seo-specialist-vs-agency",
        permanent: true,
      },
      {
        source: "/blog/how-to-rank-shopify-collection-pages",
        destination: "/blog/shopify-collection-pages-not-ranking",
        permanent: true,
      },
      {
        source: "/portfolio",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/blog/technical-seo-checklist-2026",
        destination: "/blog/technical-seo-checklist-for-websites",
        permanent: true,
      },
      {
        source: "/blog/google-business-profile-mistakes-lahore",
        destination: "/blog/google-business-profile-mistakes",
        permanent: true,
      },
      {
        source: "/blog/seo-services-lahore-cost-timeline-2026",
        destination: "/blog/seo-services-cost-guide",
        permanent: true,
      },
      {
        source: "/blog/real-estate-seo-lahore",
        destination: "/blog/real-estate-seo",
        permanent: true,
      },
      {
        source: "/blog/performance-marketing-pakistan",
        destination: "/blog/performance-marketing",
        permanent: true,
      },
      {
        source: "/blog/choose-seo-consultant-pakistan-vs-agency",
        destination: "/blog/how-to-choose-seo-specialist",
        permanent: true,
      },
      {
        source: "/blog/meta-ads-vs-google-ads-pakistan",
        destination: "/blog/google-ads-vs-meta-ads",
        permanent: true,
      },
      {
        source: "/blog/ai-automation-small-marketing-teams-pakistan-workflows",
        destination: "/blog/ai-automation-small-businesses",
        permanent: true,
      },
      {
        source: "/blog/technical-seo-checklist-2026-pakistani-websites",
        destination: "/blog/technical-seo-checklist-for-websites",
        permanent: true,
      },
      {
        source: "/blog/ai-automation-small-marketing-team",
        destination: "/blog/ai-automation-small-businesses",
        permanent: true,
      },
      {
        source: "/blog/ecommerce-seo-pakistan",
        destination: "/blog/seo-for-ecommerce-websites",
        permanent: true,
      },
      {
        source: "/blog/how-long-does-seo-take-pakistan",
        destination: "/blog/how-long-does-seo-take",
        permanent: true,
      },
      {
        source: "/blog/local-seo-lahore-google-business-profile-guide",
        destination: "/blog/google-business-profile-pakistan",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
