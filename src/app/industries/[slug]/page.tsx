import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell, { PageCta, PageHeader } from "@/components/layout/PageShell";
import MissedCallCalculator from "@/components/interactive/MissedCallCalculator";
import WhatsAppButton from "@/components/interactive/WhatsAppButton";
import { cases } from "@/config/cases";
import { liveIndustries } from "@/config/industries";
import { products } from "@/config/products";
import { site } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return liveIndustries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = liveIndustries.find((i) => i.slug === slug);
  if (!ind) return {};
  return {
    title: `${ind.seoTitle ?? ind.name} | ${site.name}`,
    description: ind.intro,
    alternates: { canonical: `/industries/${ind.slug}` },
  };
}

const h2 = "display max-w-[20ch] text-[clamp(2rem,4vw,3.5rem)]";

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = liveIndustries.find((i) => i.slug === slug);
  if (!ind) notFound();

  const linkedCase = ind.caseId ? cases.find((c) => c.id === ind.caseId) : undefined;
  const services = (ind.serviceIds ?? []).flatMap((id) => products.filter((p) => p.id === id));
  const ray = site.rayDemoPhone;

  return (
    <PageShell>
      <PageHeader
        eyebrow={ind.eyebrow ?? ind.name}
        title={ind.headline ?? ind.name}
        intro={ind.intro}
        crumbs={[
          { label: "Industries", href: "/industries" },
          { label: ind.name, href: `/industries/${ind.slug}` },
        ]}
      />

      {/* CTAs + optional live demo */}
      <section className="border-b border-rule">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-6 md:px-8">
          {ind.rayDemo ? (
            <p className="font-semibold">
              Hear it yourself. <span className="font-normal text-graphite">Ray is our demo AI receptionist.</span>
            </p>
          ) : (
            <p className="font-semibold">Free audit first. Fixed price after.</p>
          )}
          <div className="flex flex-wrap gap-3">
            {ind.rayDemo && ray ? (
              <a href={`tel:+${ray}`} className="inline-flex min-h-12 items-center bg-orange px-6 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5">
                Call Ray now
              </a>
            ) : (
              <Link href={site.bookHref} className="inline-flex min-h-12 items-center bg-orange px-6 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5">
                {site.cta}
              </Link>
            )}
            <WhatsAppButton
              label={ind.rayDemo ? "Request a Ray demo call" : "Ask on WhatsApp"}
              message={ind.rayDemo ? "Hi Taameer, please call me with a Ray demo for my clinic." : `Hi Taameer, I run a business in ${ind.name.toLowerCase()}.`}
            />
          </div>
        </div>
      </section>

      {/* Pains in their words */}
      {ind.pains && (
        <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
          <h2 className={h2}>Sound familiar?</h2>
          <ul className="mt-10 grid gap-px border border-ink bg-ink md:grid-cols-2">
            {ind.pains.map((p) => (
              <li key={p.quote} className="bg-sheet p-6 md:p-8">
                <p className="text-2xl font-semibold tracking-tight">&ldquo;{p.quote}&rdquo;</p>
                <p className="mt-3 text-graphite">{p.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Calculator */}
      {ind.calculator && (
        <section id="calculator" className="border-t border-rule">
          <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
            <p className="text-sm font-semibold text-orange">Missed-call calculator</p>
            <h2 className={`${h2} mt-3`}>What do missed calls cost you?</h2>
            <div className="mt-10">
              <MissedCallCalculator />
            </div>
          </div>
        </section>
      )}

      {/* Packages */}
      {ind.packages && (
        <section id="packages" className="border-t border-rule">
          <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
            <h2 className={h2}>Three ways to start</h2>
            <p className="mt-4 max-w-[64ch] text-graphite">
              Fixed price in writing after the free audit. Call minutes and WhatsApp fees billed at cost. We take 4 builds/month with a 14-day conditional go-live guarantee (month 1 care waived if late when onboarding approvals arrive within 48h).
            </p>
            <ul className="mt-10 grid gap-px border border-ink bg-ink md:grid-cols-3">
              {ind.packages.map((pk) => (
                <li key={pk.name} className={`flex flex-col p-6 md:p-8 ${pk.featured ? "bg-orange text-[#15171a]" : "bg-sheet"}`}>
                  {pk.featured && <p className="text-sm font-semibold">Most clinics start here</p>}
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight">{pk.name}</h3>
                  <p className="mt-4 text-3xl font-semibold tabular-nums">{pk.setup}</p>
                  <p className={pk.featured ? "" : "text-graphite"}>{pk.monthly}</p>
                  <ul className="mt-6 flex-1 space-y-2 border-t border-current/20 pt-5">
                    {pk.contents.map((c) => (
                      <li key={c} className="flex gap-3">
                        <span aria-hidden className={`mt-2 h-1.5 w-1.5 shrink-0 ${pk.featured ? "bg-[#15171a]" : "bg-orange"}`} />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={site.bookHref}
                    className={`mt-8 inline-flex min-h-12 items-center justify-center px-6 font-semibold ${pk.featured ? "bg-[#15171a] text-[#ff4f00]" : "border border-ink hover:bg-ink hover:text-sheet"}`}
                  >
                    Start with {pk.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-graphite">
              <strong>{site.capacityNote}.</strong> {site.guarantee}
            </p>
          </div>
        </section>
      )}

      {/* How it works */}
      {ind.steps && (
        <section className="border-t border-rule">
          <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
            <h2 className={h2}>How it works</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-4">
              {ind.steps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-ink pt-5">
                  <span className="text-sm font-semibold tabular-nums text-orange">0{i + 1}</span>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-graphite">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Who it's for + services + proof */}
      <section className="border-t border-rule">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-12 md:px-8">
          <div className="md:col-span-5">
            {ind.segments && (
              <>
                <h2 className="text-2xl font-semibold tracking-tight">Built for</h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {ind.segments.map((s) => (
                    <li key={s} className="border border-ink px-4 py-2 font-semibold">{s}</li>
                  ))}
                </ul>
              </>
            )}
            {linkedCase && (
              <div className="mt-10 border border-ink p-6">
                <p className="text-sm font-semibold text-orange">{linkedCase.kind}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{linkedCase.name}</h3>
                <p className="mt-3 text-graphite">{linkedCase.built}</p>
                <Link href={`/work/${linkedCase.id}`} className="mt-6 inline-flex min-h-11 items-center border border-ink px-4 text-sm font-semibold hover:bg-ink hover:text-sheet">
                  See how {linkedCase.name} works →
                </Link>
              </div>
            )}
          </div>
          {services.length > 0 && (
            <div className="md:col-span-7">
              <h2 className="text-2xl font-semibold tracking-tight">What we use</h2>
              <ul className="mt-6 grid gap-px border border-ink bg-ink sm:grid-cols-2">
                {services.map((p) => (
                  <li key={p.id} className="bg-sheet">
                    <Link href={`/services/${p.slug}`} className="group flex h-full flex-col gap-2 p-6 transition-colors hover:bg-ink hover:text-sheet">
                      <span className="text-sm text-graphite group-hover:text-sheet/70">{p.what}</span>
                      <span className="text-xl font-semibold tracking-tight">{p.name}</span>
                      <span className="text-graphite group-hover:text-sheet/80">{p.body}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      {ind.faqs && (
        <section className="border-t border-rule">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-12 md:px-8">
            <h2 className="display text-[clamp(2rem,4vw,3.5rem)] md:col-span-4">Common questions</h2>
            <div className="border-t border-ink md:col-span-8">
              {ind.faqs.map((f) => (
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
      )}

      <PageCta
        line={ind.ctaLine ?? "Not sure where to start? The audit tells you."}
        whatsappMessage={`Hi Taameer, I'd like a free audit. Industry: ${ind.name}.`}
      />
    </PageShell>
  );
}
