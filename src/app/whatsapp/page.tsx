import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageHeader } from "@/components/layout/PageShell";
import { WhatsAppIcon } from "@/components/interactive/WhatsAppButton";
import { site, whatsappDisplay, whatsappLink } from "@/config/site";
import WhatsAppRedirect from "./WhatsAppRedirect";

export const metadata: Metadata = {
  title: `WhatsApp | ${site.name}`,
  description: "Message Taameer Studio directly on WhatsApp to book your free 30-minute AI audit.",
  alternates: { canonical: "/whatsapp" },
};

export default function WhatsAppPage() {
  const wa = whatsappLink("Hi Taameer Studio, I'd like a free AI audit.");
  const num = whatsappDisplay();

  return (
    <PageShell>
      {wa && <WhatsAppRedirect href={wa} />}
      <PageHeader
        eyebrow="Direct chat"
        title={wa ? "Opening WhatsApp." : "Message Taameer Studio."}
        intro={
          wa
            ? "If WhatsApp does not open automatically, tap the button below to message Zaid directly."
            : "Direct WhatsApp line is being connected. Book a 30-minute audit slot or email Zaid directly — you will get a reply within 24 hours."
        }
        crumbs={[{ label: "WhatsApp", href: "/whatsapp" }]}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
        <div className="flex flex-wrap gap-4">
          {wa ? (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center gap-2 bg-orange px-7 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon />
              <span>Open WhatsApp{num ? ` (${num})` : ""}</span>
            </a>
          ) : (
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Free AI audit")}`}
              className="inline-flex min-h-13 items-center bg-orange px-7 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5"
            >
              Email {site.email}
            </a>
          )}
          <Link
            href={site.bookHref}
            className="inline-flex min-h-13 items-center border border-ink px-7 font-semibold hover:bg-ink hover:text-sheet"
          >
            {site.cta}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
