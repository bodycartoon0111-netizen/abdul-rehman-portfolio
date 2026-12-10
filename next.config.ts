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
  { key: "X-Robots-Tag", value: "index, follow" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https; font-src 'self' data:; connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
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
    ];
  },
};

export default nextConfig;
