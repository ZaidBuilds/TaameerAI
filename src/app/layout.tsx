import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import { site } from "@/config/site";
import SmoothScroll from "@/components/layout/SmoothScroll";
import RevealObserver from "@/components/motion/RevealObserver";
import ScrollProgress from "@/components/motion/ScrollProgress";
import "./globals.css";

const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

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
    <html lang="en" className={mono.variable} suppressHydrationWarning>
      <head>
        {/* Marks JS as on, so reveal animations only hide content when they can run. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap" />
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
