import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageHeader } from "@/components/layout/PageShell";
import { WhatsAppIcon } from "@/components/interactive/WhatsAppButton";
import { site, whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: `Thank you | ${site.name}`,
  description: "Your message reached us. Here is what happens next.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/thank-you" },
};

const steps = [
  { n: "01", title: "We read it today", body: `A real person replies ${site.responseTime}, on WhatsApp or email.` },
  { n: "02", title: "A short call", body: "30 minutes on how you get customers and where time leaks. No slides." },
  { n: "03", title: "Your written audit", body: "Within 24 hours of the call: what to build first, a fixed price and a timeline." },
];

export default function ThankYouPage() {
  const wa = whatsappLink("Hi Taameer, I just sent the contact form.");
  return (
    <PageShell>
      <PageHeader
        eyebrow="Received"
        title="Got it. Here's what happens next."
        intro="Thanks for reaching out. Nothing else to fill in."
      />

      <section className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
        <ol className="grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="border-t border-ink pt-6">
              <span className="text-sm font-semibold text-orange">{s.n}</span>
              <h2 className="mt-2 text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-graphite">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-wrap gap-4">
          {wa ? (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 bg-orange px-6 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon size={18} />
              <span>Faster? Message us on WhatsApp</span>
            </a>
          ) : (
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-12 items-center bg-orange px-6 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5"
            >
              Email {site.email}
            </a>
          )}
          <Link href="/work" className="inline-flex min-h-12 items-center border border-ink px-6 font-semibold hover:bg-ink hover:text-sheet">
            See our work while you wait
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
