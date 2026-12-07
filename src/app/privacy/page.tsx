import type { Metadata } from "next";
import PageShell, { PageHeader } from "@/components/layout/PageShell";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${site.name}`,
  description: "How Taameer Studio handles consultation bookings, WhatsApp inquiries and client system data.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "1. Who we are",
    body: `${site.name} is an AI engineering agency operated by ${site.founder} in ${site.location}. Contact for any privacy question or deletion request: ${site.email}.`,
  },
  {
    title: "2. What information we collect",
    body: "This marketing site is static and does not run advertising pixels or third-party behavioral trackers. We only receive personal details when you choose to book a consultation via Calendly, send the contact form, message us on WhatsApp or send an email. That includes your name, business name, email address or phone number, and anything you write in the form or pre-call questionnaire.",
  },
  {
    title: "3. How we use that information",
    body: "We use your contact details and pre-call notes strictly to prepare your written AI audit, conduct your 30-minute consultation and reply to your inquiry. We do not sell, rent or share your contact details with third-party marketers.",
  },
  {
    title: "4. Client project data",
    body: "When we build an AI voice agent, WhatsApp bot or workflow automation for your business, operational data stays in your own tools (such as your Google Calendar, Google Sheets, CRM or database). We never reuse client business data or customer transcripts to train public AI models.",
  },
  {
    title: "5. Third-party services",
    body: "This site is hosted on Netlify, and contact form submissions are stored by Netlify Forms. Embedded scheduling uses Calendly, and direct chat links open WhatsApp (Meta). Each service handles data submitted directly through its interface under its own privacy terms.",
  },
  {
    title: "6. Your rights and deletion requests",
    body: `You can ask to see, export or delete any consultation record or project access credentials at any time by emailing ${site.email}. Requests are handled within 7 working days.`,
  },
];

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Legal"
        title="Privacy policy."
        intro="Plain-language summary of what we collect when you book an audit or message us, and how client system data is isolated."
        crumbs={[{ label: "Privacy", href: "/privacy" }]}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
        <p className="text-sm text-graphite">Last updated: November 2026</p>
        <div className="mt-10 max-w-[72ch] border-t border-ink">
          {sections.map((s) => (
            <div key={s.title} className="border-b border-rule py-8">
              <h2 className="text-xl font-semibold tracking-tight">{s.title}</h2>
              <p className="mt-3 text-graphite">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
