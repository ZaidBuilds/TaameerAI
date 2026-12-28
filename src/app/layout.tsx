import type { Metadata, Viewport } from "next";
import { Big_Shoulders, JetBrains_Mono, Outfit } from "next/font/google";
import { site } from "@/config/site";
import SmoothScroll from "@/components/layout/SmoothScroll";
import RevealObserver from "@/components/motion/RevealObserver";
import ScrollProgress from "@/components/motion/ScrollProgress";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-shoulders",
  display: "swap",
});
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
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
  themeColor: "#0A0A0A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${outfit.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="bg-sheet text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-orange focus:px-4 focus:py-2 focus:text-[#0a0a0a]"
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
              areaServed: ["Global"],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "sales",
                email: site.email,
                ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
                availableLanguage: ["English"],
              },
              founder: { "@type": "Person", name: site.founder, url: site.founderUrl },
              sameAs: site.founderSocials.map((s) => s.href),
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
