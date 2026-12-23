import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/navigation/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import GoogleAnalytics from "@/components/seo/GoogleAnalytics";
import {
  buildPersonJsonLd,
  buildWebsiteJsonLd,
  defaultMetadata,
} from "@/lib/seo";

// Desktop-only cursor, code-split; no ssr: false (Server Component).
const SignalCursor = dynamic(
  () => import("@/components/cursor/SignalCursor").then((mod) => mod.SignalCursor),
);

// Manrope is a variable font (weight 200-800): load its single variable
// latin file instead of five static instances, so the H1 weight (800)
// is preloaded in one file and paints sooner on mobile.
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = defaultMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#edf0e9",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className={cn("bg-paper font-sans text-ink", "min-h-screen")}>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2257235721886769" crossOrigin="anonymous" />
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <GoogleAnalytics id={process.env.NEXT_PUBLIC_GA_ID} />
        ) : null}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-pine focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to content
        </a>
        <JsonLd data={buildWebsiteJsonLd()} />
        <JsonLd data={buildPersonJsonLd()} />
        <SignalCursor />
        <Header />
        <div id="main" className="pt-28 sm:pt-32">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
