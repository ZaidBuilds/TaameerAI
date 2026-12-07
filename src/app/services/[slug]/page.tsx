import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell, { PageCta, PageHeader } from "@/components/layout/PageShell";
import WhatsAppButton from "@/components/interactive/WhatsAppButton";
import { cases } from "@/config/cases";
import { products } from "@/config/products";
import { serviceDetails } from "@/config/services";
import { site } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  const detail = serviceDetails[product.id];
  const title = `${detail.seoTitle ?? `${product.name} — ${product.what}`} | ${site.name}`;
  return {
    title,
    description: detail.intro,
    alternates: { canonical: `/services/${product.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const detail = serviceDetails[product.id];
  const linkedCase = detail.caseId ? cases.find((c) => c.id === detail.caseId) : undefined;
  const pairs = detail.pairsWith.flatMap((id) => products.filter((p) => p.id === id));

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: detail.eyebrow ?? product.name,
    serviceType: product.what,
    description: detail.intro,
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    areaServed: ["India", "United Arab Emirates", "Kuwait", "United Kingdom", "Global"],
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: detail.tiers[0].setup.replace(/[^\d]/g, "") || "19999",
      description: "Starting bundle price. Fixed quote provided after free audit.",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: detail.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <PageHeader
        eyebrow={detail.eyebrow ?? product.name}
        title={detail.headline}
        intro={detail.intro}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: product.name, href: `/services/${product.slug}` },
        ]}
      />

      {/* Fact strip */}
      <section className="border-b border-rule">
        <dl className="mx-auto grid max-w-[1400px] grid-cols-2 gap-px bg-rule md:grid-cols-4">
          {[
            { k: "Live in", v: detail.timeline },
            { k: "Price", v: "Fixed, agreed in writing" },
            { k: "Runs on", v: "Your number, tools and accounts" },
            { k: "You own", v: "Every line of code and workflow" },
          ].map((f) => (
            <div key={f.k} className="bg-sheet px-5 py-6 md:px-8">
              <dt className="text-sm text-graphite">{f.k}</dt>
              <dd className="mt-1 font-semibold tracking-tight md:text-lg">{f.v}</dd>
            </div>
          ))}
        </dl>
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-rule px-5 py-6 md:px-8">
          <p className="font-semibold">
            From {detail.tiers[0].setup} <span className="font-normal text-graphite">· 3 bundles · fixed quote after the free audit</span>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={site.bookHref}
              className="inline-flex min-h-12 items-center bg-orange px-6 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5"
            >
              {site.cta}
            </Link>
            <WhatsAppButton
              label={`Ask about ${product.name}`}
              message={`Hi Taameer Studio, I want to learn more about ${product.name}.`}
            />
          </div>
        </div>
      </section>

      {/* Today vs With Taameer Studio pain table */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
        <h2 className="display max-w-[18ch] text-[clamp(2rem,4vw,3.5rem)]">Before and after</h2>
        <div className="mt-10 overflow-x-auto border border-ink">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-ink bg-ink text-sheet">
                <th className="p-5 text-sm font-semibold md:w-1/2 md:p-6">Today</th>
                <th className="border-l border-sheet/20 p-5 text-sm font-semibold md:w-1/2 md:p-6">With {product.name}</th>
              </tr>
            </thead>
            <tbody>
              {detail.pains.map((row) => (
                <tr key={row.today} className="border-b border-rule last:border-b-0">
                  <td className="p-5 text-graphite md:p-6">{row.today}</td>
                  <td className="border-l border-rule p-5 font-semibold md:p-6">{row.fixed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* What we set up: sub-offers */}
      <section className="border-t border-rule">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
          <p className="text-sm font-semibold text-orange">{detail.setups.length} ways we help</p>
          <h2 className="display mt-3 max-w-[18ch] text-[clamp(2rem,4vw,3.5rem)]">What we set up</h2>
          <div className="mt-10 grid gap-px border border-ink bg-ink md:grid-cols-3">
            {detail.setups.map((s) => (
              <article key={s.name} className="flex flex-col bg-sheet p-6 md:p-8">
                <p className="text-sm font-semibold text-orange">{s.time}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{s.name}</h3>
                <p className="mt-3 text-graphite">{s.body}</p>
                <ul className="mt-6 space-y-2 border-t border-rule pt-5">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-orange" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-rule">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
          <h2 className="display max-w-[18ch] text-[clamp(2rem,4vw,3.5rem)]">How it works</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {detail.steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-ink pt-5">
                <span className="text-sm font-semibold tabular-nums text-orange">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-graphite">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Illustrative math example (when defined, e.g. Taameer Voice for clinics) */}
      {detail.mathExample && (
        <section className="border-y border-rule bg-ink py-20 text-sheet">
          <div className="mx-auto grid max-w-[1400px] gap-10 px-5 md:grid-cols-12 md:px-8">
            <div className="md:col-span-5">
              <p className="text-sm font-semibold text-orange">Leak math</p>
              <h2 className="display mt-3 text-[clamp(2rem,4vw,3.25rem)]">{detail.mathExample.title}</h2>
              <p className="mt-6 text-sheet/75">{detail.mathExample.note}</p>
            </div>
            <div className="md:col-span-7">
              <dl className="border-t border-sheet/25">
                {detail.mathExample.rows.map((r) => (
                  <div key={r.label} className="flex flex-wrap items-baseline justify-between gap-4 border-b border-sheet/20 py-5">
                    <dt className="text-sheet/75">{r.label}</dt>
                    <dd className="text-xl font-semibold tabular-nums text-orange">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* What's included & Best for */}
      <section className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-12 md:px-8">
        <div className="md:col-span-7">
          <h2 className="text-2xl font-semibold tracking-tight">Every build includes</h2>
          <ul className="mt-6 border-t border-ink">
            {detail.includes.map((item, i) => (
              <li key={item} className="flex gap-4 border-b border-rule py-4">
                <span className="text-sm font-semibold tabular-nums text-orange">0{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-5">
          <h2 className="text-2xl font-semibold tracking-tight">Best suited for</h2>
          <ul className="mt-6 space-y-3 border-t border-ink pt-6">
            {detail.bestFor.map((b) => (
              <li key={b} className="border-l-2 border-orange pl-4 font-semibold">
                {b}
              </li>
            ))}
          </ul>

          {linkedCase && (
            <div className="mt-10 border border-ink p-6">
              <p className="text-sm font-semibold text-orange">{linkedCase.kind}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{linkedCase.name}</h3>
              <p className="mt-3 text-graphite">{linkedCase.built}</p>
              <Link
                href={`/work/${linkedCase.id}`}
                className="mt-6 inline-flex min-h-11 items-center border border-ink px-4 text-sm font-semibold hover:bg-ink hover:text-sheet"
              >
                Read {linkedCase.name} case study →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-rule">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-12 md:px-8">
          <h2 className="display text-[clamp(2rem,4vw,3.5rem)] md:col-span-4">Common questions</h2>
          <div className="border-t border-ink md:col-span-8">
            {detail.faqs.map((f) => (
              <details key={f.q} className="group border-b border-rule">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-2xl leading-none text-orange transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-[62ch] pb-6 text-graphite">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing: Basic / Standard / Premium bundles */}
      <section id="pricing" className="border-t border-rule">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
          <h2 className="display max-w-[18ch] text-[clamp(2rem,4vw,3.5rem)]">Three bundles</h2>
          <p className="mt-4 max-w-[56ch] text-graphite">
            Fixed price in writing after the free audit. Call minutes, WhatsApp fees and AI usage are billed at cost, with zero markup.
          </p>
          <ul className="mt-10 grid gap-px border border-ink bg-ink md:grid-cols-3">
            {detail.tiers.map((t) => (
              <li key={t.name} className={`flex flex-col p-6 md:p-8 ${t.featured ? "bg-orange text-[#15171a]" : "bg-sheet"}`}>
                {t.featured ? <p className="text-sm font-semibold">Most popular</p> : <p className="text-sm font-semibold text-orange">{t.name}</p>}
                {t.featured && <p className="text-sm font-semibold">{t.name}</p>}
                <p className="mt-3 text-3xl font-semibold tabular-nums">{t.setup}</p>
                <p className={t.featured ? "" : "text-graphite"}>{t.monthly ? `+ ${t.monthly}` : "one-time"}</p>
                <p className="mt-5 flex-1 border-t border-current/20 pt-5">{t.summary}</p>
                <Link
                  href={site.bookHref}
                  className={`mt-8 inline-flex min-h-12 items-center justify-center px-6 font-semibold ${t.featured ? "bg-[#15171a] text-[#ff4f00]" : "border border-ink hover:bg-ink hover:text-sheet"}`}
                >
                  Start with {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pairs well with */}
      <section className="border-t border-rule">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
          <h2 className="text-2xl font-semibold tracking-tight">Pairs well with</h2>
          <ul className="mt-6 grid gap-px border border-ink bg-ink sm:grid-cols-2">
              {pairs.map((p) => (
                <li key={p.id} className="bg-sheet">
                  <Link href={`/services/${p.slug}`} className="group flex h-full flex-col gap-2 p-6 transition-colors hover:bg-ink hover:text-sheet">
                    <span className="text-sm text-graphite group-hover:text-sheet/70">{p.what}</span>
                    <span className="text-xl font-semibold tracking-tight">{p.name}</span>
                    <span className="text-graphite group-hover:text-sheet/80">{p.body}</span>
                    <span className="mt-2 text-sm font-semibold text-orange">Details →</span>
                  </Link>
                </li>
              ))}
            </ul>
        </div>
      </section>

      <PageCta
        line={`Want ${product.name} scoped for your team?`}
        whatsappMessage={`Hi Taameer Studio, I'd like a free audit for ${product.name}.`}
      />
    </PageShell>
  );
}
