import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/config/site";
import SmoothScroll from "@/components/layout/SmoothScroll";
import RevealObserver from "@/components/motion/RevealObserver";
import ScrollProgress from "@/components/motion/ScrollProgress";
import "./globals.css";

const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

// Self-hosted so no third-party stylesheet blocks first paint. Files from Fontshare (ITF Free Font License).
const sans = localFont({
  src: [
    { path: "./fonts/GeneralSans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/GeneralSans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GeneralSans-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/GeneralSans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-general-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — ${site.metaTitle}`,
  description: site.description,
  openGraph: { title: `${site.name}. ${site.title}`, description: site.description, url: site.url, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, creator: "@ZaidBuildsai" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/*
          1. Marks JS as on, so reveal animations only hide content when they can run.
          2. Netlify injects an HTML comment (plus a newline) into <head> on the live deploy.
             React can't match those nodes, throws #418 and re-renders the whole page on the
             client, which costs a full extra render on every load. Strip them before hydration.
             React itself never renders comments or whitespace text into <head>.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');for(var n=document.head.firstChild,x;n;n=x){x=n.nextSibling;if(n.nodeType===8||(n.nodeType===3&&!n.nodeValue.trim()))n.remove()}",
          }}
        />
      </head>
      <body className="bg-sheet text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-orange focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: site.name,
              url: site.url,
              logo: `${site.url}/brand/logo-512.png`,
              foundingDate: "2026",
              slogan: site.tagline,
              description: site.mission,
              email: site.email,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Meerut",
                addressRegion: "Uttar Pradesh",
                addressCountry: "IN",
              },
              areaServed: ["India", "United Arab Emirates", "Kuwait", "United Kingdom", "Global"],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "sales",
                email: site.email,
                ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
                availableLanguage: ["English", "Hindi"],
              },
              founder: { "@type": "Person", name: site.founder, url: site.founderUrl },
              sameAs: site.socials.map((s) => s.href),
            }),
          }}
        />
        <SmoothScroll />
        <RevealObserver />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
