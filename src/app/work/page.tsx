import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageCta, PageHeader } from "@/components/layout/PageShell";
import { cases } from "@/config/cases";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Work & Case Studies | ${site.name}`,
  description:
    "Real client projects, live platforms and in-house products built by Taameer Studio: Gyannova, ICanTake, Ray voice AI receptionist, Subharti Smart Assistant, JantaX, CoRide and Friday.",
  alternates: { canonical: "/work" },
};

export default function WorkIndexPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Work"
        title="Real systems. Honest labels."
        intro="Every build is labeled honestly: client project, live platform, live website, in-house product or built system. Real screenshots wherever the product runs; an illustration, marked as such, where it doesn't. No invented numbers."
        crumbs={[{ label: "Work", href: "/work" }]}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          {cases.map((c) => (
            <article key={c.id} className="flex flex-col justify-between border border-ink p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-orange">{c.kind}</span>
                  <span className="text-graphite">{c.sector}</span>
                </div>
                <h2 className="display mt-3 text-3xl md:text-4xl">{c.name}</h2>
                <p className="mt-4 text-lg">{c.result}</p>

                {c.image && c.galleryMobile && (
                  <ul className="mt-6 grid grid-cols-3 gap-3">
                    {[{ src: c.image, alt: `Screenshot of ${c.name}` }, ...(c.gallery ?? []).slice(0, 2)].map((g) => (
                      <li key={g.src}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/img/${g.src}`} alt={g.alt} loading="lazy" className="block h-auto w-full border border-rule" />
                      </li>
                    ))}
                  </ul>
                )}

                {c.image && !c.galleryMobile && (
                  <figure className="mt-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/img/${c.image}`}
                      alt={c.imageReal ? `Screenshot of ${c.name}` : `${c.name} illustration`}
                      loading="lazy"
                      className="block h-auto w-full border border-rule"
                    />
                    {!c.imageReal && <figcaption className="mt-2 text-xs text-graphite">Illustration, not a screenshot.</figcaption>}
                  </figure>
                )}

                <p className="mt-6 text-sm text-graphite">{c.stack.join(" · ")}</p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
                <span className="text-sm font-semibold">{c.status}</span>
                <Link
                  href={`/work/${c.id}`}
                  className="inline-flex min-h-11 items-center bg-ink px-5 text-sm font-semibold text-sheet transition-colors hover:bg-orange hover:text-[#15171a]"
                >
                  Read case study →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PageCta line="Want us to audit your workflow next?" />
    </PageShell>
  );
}
