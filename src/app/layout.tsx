import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { site } from "@/config/site";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — ${site.metaTitle}`,
  description: site.description,
  openGraph: { title: `${site.name}. ${site.title}`, description: site.description, url: site.url, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, creator: "@ZaidBuildsai" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f8" },
    { media: "(prefers-color-scheme: dark)", color: "#121416" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="bg-sheet text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-orange focus:px-4 focus:py-2 focus:text-[#15171a]"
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
        {children}
      </body>
    </html>
  );
}
