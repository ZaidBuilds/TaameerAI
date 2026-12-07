import type { Metadata } from "next";
import PageShell, { PageHeader } from "@/components/layout/PageShell";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Terms of Service | ${site.name}`,
  description: "Plain-language terms for audits, projects, payments, ownership and care plans with Taameer.",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    title: "1. Who we are",
    body: `${site.name} is a web and AI studio operated by ${site.founder} in ${site.location}. Questions about these terms: ${site.email}.`,
  },
  {
    title: "2. Free audit and quotes",
    body: "The consultation and written audit are free and carry no obligation. Every project starts with a written fixed quote that lists scope, timeline and price. A quote is valid for 14 days.",
  },
  {
    title: "3. Payments",
    body: "Unless the quote says otherwise, 50% is paid before work starts and 50% at go-live. Monthly care plans are billed in advance. Prices exclude GST where it applies.",
  },
  {
    title: "4. Third-party costs",
    body: "Call minutes, WhatsApp (Meta) message fees, AI model usage, domains and hosting are billed at cost with zero markup, or paid directly by you on accounts in your name. We tell you the expected range before you sign.",
  },
  {
    title: "5. Who owns the work",
    body: "Once paid in full, you own the website code, workflows, prompts and data we build for you. We may show the project in our portfolio unless you ask us not to in writing.",
  },
  {
    title: "6. Changes in scope",
    body: "New work outside the agreed scope is quoted separately in writing before we start it. Nothing is added to your bill without your approval.",
  },
  {
    title: "7. Support after launch",
    body: "Every project includes 30 days of bug fixes after go-live. After that, a care plan covers monitoring, fixes and monthly reporting. Without a care plan, support is billed per request.",
  },
  {
    title: "8. Your responsibilities",
    body: "You provide timely access to the accounts and content we need. You are responsible for how your business uses messaging and calling, including WhatsApp Business policies, TRAI rules and data-protection law. We set systems up to support that.",
  },
  {
    title: "9. AI limits and liability",
    body: "AI agents can make mistakes. We build in human handover and limit answers to your approved information, but you remain responsible for business decisions. Our total liability for any claim is limited to the fees you paid us in the three months before it.",
  },
  {
    title: "10. Ending the work",
    body: "Either side can end a care plan with 30 days' written notice. Work completed up to that point is paid for, and everything you own is handed over.",
  },
  {
    title: "11. Governing law",
    body: "These terms are governed by the laws of India. Courts in Meerut, Uttar Pradesh have jurisdiction.",
  },
];

export default function TermsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Legal"
        title="Terms of service."
        intro="How audits, projects, payments and ownership work with us. Your signed quote takes priority over this page if they differ."
        crumbs={[{ label: "Terms", href: "/terms" }]}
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
