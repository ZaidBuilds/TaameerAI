import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageCta, PageHeader } from "@/components/layout/PageShell";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `About | ${site.name}`,
  description:
    "Taameer Studio is an AI engineering agency founded by Mohd Zaid in Meerut, India. We audit how a business runs before writing a line of automation.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Audit before we build.",
    body: "No system gets built until a 30-minute audit proves where time or leads are actually leaking.",
  },
  {
    title: "Build on your tools.",
    body: "Your existing phone number, Google Calendar, WhatsApp Business and CRM. No forced platform switch.",
  },
  {
    title: "Everything stays yours.",
    body: "You own the code, workflows, domain and accounts at handover. No vendor lock-in or surprise bills.",
  },
  {
    title: "Third-party costs at cost.",
    body: "Call minutes, Meta WhatsApp fees and LLM tokens are billed directly at cost with zero markup.",
  },
  {
    title: "Honest by default.",
    body: "Real builds, real labels, zero invented percentages or fake urgency.",
  },
];

const story = [
  {
    place: "Meerut",
    title: "It started at home.",
    body: "A BCA at Subharti University and hands-on training in Python, data science and DSA. The first real system was the Subharti Smart Assistant, built for that same university.",
  },
  {
    place: "North India",
    title: "First clients, real stakes.",
    body: "Gyannova's student platform, the ICanTake expert marketplace and a friend's seafood restaurant in Saharanpur. Live sites with payments, bookings and customers on the other end.",
  },
  {
    place: "In-house",
    title: "Products to prove the craft.",
    body: "Ray the voice receptionist, JantaX, CoRide, Friday and 50+ n8n workflows. Built on our own time so clients get patterns that already work.",
  },
  {
    place: "Global",
    title: "Built in Meerut. Working anywhere.",
    body: "Same audit-first process, run over WhatsApp and video calls. Location doesn't change the standard; the work has to pay for itself.",
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="About Taameer Studio"
        title="Audit first. Then build what pays."
        intro="Taameer is a web and AI studio. We build practical websites, AI voice receptionists, WhatsApp agents, n8n workflows and full-stack web apps that take repetitive work off small teams."
        crumbs={[{ label: "About", href: "/about" }]}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <figure className="mb-10 border border-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/founder-zaid.webp"
                alt={`${site.founder}, founder of ${site.name}`}
                width={1200}
                height={801}
                className="block aspect-[4/5] h-auto w-full object-cover object-[50%_20%]"
              />
              <figcaption className="border-t border-ink px-4 py-3 text-sm">
                <span className="font-semibold">{site.founder}</span> · Founder, AI and agentic engineer
              </figcaption>
            </figure>
            <p className="text-sm font-semibold text-orange">Founder</p>
            <h2 className="display mt-3 text-[clamp(2rem,4vw,3.5rem)]">You work directly with the builder.</h2>
            <p className="mt-6 text-graphite">
              Taameer Studio is led by {site.founder} ({site.founderHandle}) from Meerut, Uttar Pradesh, India. We work with clinics, coaching institutes and growing service businesses across India, the Gulf, the UK and globally.
            </p>
            <div className="mt-8 border-t border-rule pt-6">
              <p className="text-sm font-semibold">Founder links ({site.founderHandle})</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-graphite">
                {site.founderSocials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight">How we operate</h2>
            <ol className="mt-6 border-t border-ink">
              {principles.map((p, i) => (
                <li key={p.title} className="grid gap-2 border-b border-rule py-6 sm:grid-cols-12 sm:gap-6">
                  <span className="text-sm font-semibold tabular-nums text-orange sm:col-span-1">0{i + 1}</span>
                  <h3 className="text-xl font-semibold sm:col-span-4">{p.title}</h3>
                  <p className="text-graphite sm:col-span-7">{p.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/services" className="inline-flex min-h-12 items-center border border-ink px-6 font-semibold hover:bg-ink hover:text-sheet">
                Explore services
              </Link>
              <Link href="/work" className="inline-flex min-h-12 items-center border border-ink px-6 font-semibold hover:bg-ink hover:text-sheet">
                See real builds
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-rule">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
          <p className="text-sm font-semibold text-orange">The story</p>
          <h2 className="display mt-3 max-w-[20ch] text-[clamp(2rem,4vw,3.5rem)]">From Meerut to anywhere.</h2>
          <ol className="mt-12 grid gap-0 md:grid-cols-4">
            {story.map((s, i) => (
              <li
                key={s.place}
                className={`border-l-4 p-6 md:border-l-0 md:border-t-4 ${i === story.length - 1 ? "border-orange" : "border-ink"}`}
              >
                <span className="text-sm font-semibold tabular-nums text-graphite">
                  0{i + 1} · {s.place}
                </span>
                <h3 className="mt-3 text-xl font-semibold leading-snug">{s.title}</h3>
                <p className="mt-3 text-graphite">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PageCta />
    </PageShell>
  );
}
