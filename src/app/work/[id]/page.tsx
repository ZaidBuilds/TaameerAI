import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell, { PageCta, PageHeader } from "@/components/layout/PageShell";
import WhatsAppButton from "@/components/interactive/WhatsAppButton";
import { cases } from "@/config/cases";
import { products } from "@/config/products";
import { site } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const item = cases.find((c) => c.id === id);
  if (!item) return {};
  return {
    title: `${item.name} — ${item.kind} | ${site.name}`,
    description: `${item.result} ${item.built}`,
    alternates: { canonical: `/work/${item.id}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = cases.find((c) => c.id === id);
  if (!item) notFound();

  const relatedService = products.find((p) => p.slug === item.serviceSlug);

  return (
    <PageShell>
      <PageHeader
        eyebrow={`${item.kind} · ${item.sector}`}
        title={item.name}
        intro={item.built}
        crumbs={[
          { label: "Work", href: "/work" },
          { label: item.name, href: `/work/${item.id}` },
        ]}
      />

      {/* 01 — Result */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-20">
          <p className="text-sm font-semibold text-orange">01 · The result</p>
          <p className="display mt-4 max-w-[28ch] text-[clamp(1.75rem,3.6vw,3.25rem)] leading-tight">{item.result}</p>
        </div>
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 pb-10 md:px-8">
          <div>
            <p className="text-sm text-graphite">Status</p>
            <p className="font-semibold">{item.status}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center border border-ink px-5 font-semibold hover:bg-ink hover:text-sheet"
              >
                Visit live site ↗
              </a>
            )}
            <WhatsAppButton
              label="Build something like this"
              message={`Hi Taameer Studio, I saw the ${item.name} case study and want a similar system.`}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
        {/* 02 — Brief */}
        <p className="text-sm font-semibold text-orange">02 · The brief</p>
        <dl className="mt-6 grid gap-8 md:grid-cols-2">
          {[
            ["The problem", item.problem],
            ["What the audit found", item.found],
          ].map(([k, v]) => (
            <div key={k} className="border-t-2 border-ink pt-5">
              <dt className="font-semibold">{k}</dt>
              <dd className="mt-3 text-lg text-graphite">{v}</dd>
            </div>
          ))}
        </dl>

        {/* 03 — What we built */}
        <div className="mt-20">
          <p className="text-sm font-semibold text-orange">03 · What we built</p>
          <p className="mt-4 max-w-[60ch] text-xl">{item.built}</p>
          <h2 className="mt-12 text-2xl font-semibold tracking-tight">How the system runs</h2>
          <ol className="mt-8 grid grid-cols-1 sm:grid-cols-5">
            {item.steps.map((s, i) => (
              <li
                key={s}
                className={`border-l-4 border-rule p-5 sm:border-l-0 sm:border-t-4 ${
                  i === item.steps.length - 1 ? "sm:border-orange" : "sm:border-ink"
                }`}
              >
                <span className="text-sm tabular-nums text-graphite">0{i + 1}</span>
                <p className="mt-2 font-semibold leading-snug">{s}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Screenshot or illustration when available */}
        {item.image && item.galleryMobile && (
          <figure className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight">Screens</h2>
            <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {[{ src: item.image, alt: `Screenshot of ${item.name}` }, ...(item.gallery ?? [])].map((g) => (
                <li key={g.src}>
                  <a href={`/img/${g.src}`} target="_blank" rel="noopener noreferrer" className="block border border-ink" aria-label={`${g.alt} (opens full size in a new tab)`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/img/${g.src}`} alt={g.alt} loading="lazy" className="block h-auto w-full" />
                  </a>
                </li>
              ))}
            </ul>
            <figcaption className="mt-3 text-sm text-graphite">Real screenshots, not mockups. Tap any screen to open it full size.</figcaption>
          </figure>
        )}

        {item.image && !item.galleryMobile && (
          <figure className="mt-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/img/${item.image}`}
              alt={item.imageReal ? `Live screenshot of ${item.name}` : `${item.name} illustration`}
              loading="lazy"
              className="block h-auto w-full border border-ink"
            />
            {!item.imageReal && <figcaption className="mt-2 text-sm text-graphite">Illustration, not a screenshot.</figcaption>}
            {item.gallery && item.gallery.length > 0 && (
              <>
                <ul className="mt-6 grid gap-6 md:grid-cols-2">
                  {item.gallery.map((g) => (
                    <li key={g.src}>
                      <a href={`/img/${g.src}`} target="_blank" rel="noopener noreferrer" className="block overflow-hidden border border-ink" aria-label={`${g.alt} (opens full size in a new tab)`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/img/${g.src}`} alt={g.alt} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-graphite">Real screenshots, not mockups. Click any screen to open it full size.</p>
              </>
            )}
          </figure>
        )}

        {/* Concrete deliverables + related service */}
        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight">What was delivered</h2>
            <ul className="mt-6 border-t border-ink">
              {item.deliverables.map((d, i) => (
                <li key={d} className="flex gap-4 border-b border-rule py-4">
                  <span className="text-sm font-semibold tabular-nums text-orange">0{i + 1}</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <p className="text-sm font-semibold text-orange">04 · The stack</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.stack.map((t) => (
                <li key={t} className="border border-ink px-3 py-1.5 text-sm font-semibold">
                  {t}
                </li>
              ))}
            </ul>
          {relatedService && (
            <div className="mt-10">
              <div className="border border-ink bg-orange p-8 text-[#15171a]">
                <p className="text-sm font-semibold">{relatedService.what}</p>
                <h2 className="display mt-2 text-3xl">{relatedService.name}</h2>
                <p className="mt-4">{relatedService.body}</p>
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="mt-8 inline-flex min-h-11 items-center border border-[#15171a] px-5 font-semibold hover:bg-[#15171a] hover:text-[#ff4f00]"
                >
                  Explore {relatedService.name} →
                </Link>
              </div>
            </div>
          )}
          </div>
        </div>
      </section>

      <PageCta
        line={`Need a system like ${item.name}?`}
        whatsappMessage={`Hi Taameer Studio, I want to scope a project similar to ${item.name}.`}
      />
    </PageShell>
  );
}
