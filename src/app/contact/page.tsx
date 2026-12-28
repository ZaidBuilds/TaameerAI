import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageHeader } from "@/components/layout/PageShell";
import BookingFlow from "@/components/interactive/BookingFlow";
import ContactForm from "@/components/interactive/ContactForm";
import { WhatsAppIcon } from "@/components/interactive/WhatsAppButton";
import { site, whatsappDisplay, whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: `Contact | ${site.name}`,
  description: `Book a 15-minute AI Ops Audit, message ${site.name} on WhatsApp or send a short form. We reply ${site.responseTime}.`,
  alternates: { canonical: "/contact" },
};

const next = [
  { n: "01", title: "We reply", body: `A real person replies ${site.responseTime}, on WhatsApp or email.` },
  { n: "02", title: "15-minute audit", body: "We look at intake, onboarding, and reporting, and name the system to build first." },
  { n: "03", title: "Fixed scope", body: "Price, timeline, and the tools involved. Yours to keep, even if you never hire us." },
];

export default function ContactPage() {
  const wa = whatsappLink();
  const num = whatsappDisplay();
  const ways = [
    { label: "Book the audit", detail: "15-minute AI Ops Audit", href: site.calendly, external: true },
    { label: "WhatsApp", detail: num ?? "Message us directly", href: wa ?? "/whatsapp", external: Boolean(wa) },
    { label: "Email", detail: site.email, href: `mailto:${site.email}`, external: false },
  ];

  return (
    <PageShell>
      <PageHeader
        eyebrow="Contact"
        title="Tell us what's slowing you down."
        intro={`Book a 15-minute AI Ops Audit, message us on WhatsApp or send the form. We reply ${site.responseTime}.`}
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <section aria-label="Ways to reach us" className="mx-auto max-w-[1400px] px-5 pt-16 md:px-8">
        <ul className="grid gap-px border border-ink bg-ink md:grid-cols-3">
          {ways.map((w) => (
            <li key={w.label} className="bg-sheet">
              <a
                href={w.href}
                {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex min-h-32 flex-col justify-between gap-4 p-6 transition-colors hover:bg-ink hover:text-sheet"
              >
                <span className="flex items-center gap-2 text-xl font-semibold">
                  {w.label === "WhatsApp" && <WhatsAppIcon size={20} />}
                  {w.label}
                </span>
                <span className="break-all text-graphite">{w.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <h2 className="display text-[clamp(1.75rem,3vw,2.5rem)]">Prefer to write it down?</h2>
          <p className="mt-4 text-graphite">Four fields. No sales sequence after.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
        <div id="calendar" className="scroll-mt-24 md:col-span-7">
          <h2 className="display text-[clamp(1.75rem,3vw,2.5rem)]">Or pick a time.</h2>
          <p className="mt-4 text-graphite">Two quick taps, then the calendar.</p>
          <div className="mt-8">
            <BookingFlow />
          </div>
        </div>
      </section>

      <section aria-labelledby="next-steps" className="border-t border-rule">
        <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
          <h2 id="next-steps" className="display text-[clamp(1.75rem,3vw,2.5rem)]">What happens next</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {next.map((s) => (
              <li key={s.n} className="border-t border-ink pt-6">
                <span className="text-sm font-semibold text-orange">{s.n}</span>
                <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-graphite">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 text-graphite">
            Working with 5–30 person B2B agencies.{" "}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-ink">How we handle your details</Link>.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
