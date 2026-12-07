"use client";

import { useState } from "react";
import Link from "next/link";
import { cases } from "@/config/cases";
import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";

export default function Work() {
  const [active, setActive] = useState(cases[0].id);
  const c = cases.find((x) => x.id === active)!;

  return (
    <section id="work" className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-36">
      <Eyebrow className="text-graphite">Selected work</Eyebrow>
      <h2 className="display mt-6 max-w-[18ch] text-[clamp(2.5rem,5vw,4.75rem)]">
        <Lines lines={["How we", "solved it."]} />
      </h2>

      <div className="mt-14 grid gap-10 md:grid-cols-12">
        {/* Case picker */}
        <div
          role="tablist"
          aria-label="Case studies"
          onKeyDown={(e) => {
            const idx = cases.findIndex((x) => x.id === active);
            const next =
              e.key === "ArrowDown" || e.key === "ArrowRight" ? (idx + 1) % cases.length
              : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (idx - 1 + cases.length) % cases.length
              : e.key === "Home" ? 0
              : e.key === "End" ? cases.length - 1
              : -1;
            if (next < 0) return;
            e.preventDefault();
            setActive(cases[next].id);
            document.getElementById(`tab-${cases[next].id}`)?.focus();
          }} className="flex gap-2 overflow-x-auto md:col-span-4 md:flex-col md:gap-2">
          {cases.map((x) => {
            const on = x.id === active;
            return (
              <button
                key={x.id}
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={on}
                aria-controls={`panel-${x.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(x.id)}
                className={`shrink-0 rounded-[18px] px-5 py-4 text-left transition-colors duration-300 md:rounded-[20px] md:py-5 ${
                  on ? "bg-panel text-white" : "bg-surface text-graphite hover:text-ink"
                }`}
              >
                <span className="block text-xl font-semibold tracking-tight md:text-2xl">{x.name}</span>
                <span className={`mt-1 block text-sm ${on ? "text-white/60" : ""}`}>{x.kind}</span>
              </button>
            );
          })}
        </div>

        {/* Case detail */}
        <div role="tabpanel" id={`panel-${c.id}`} aria-labelledby={`tab-${c.id}`} className="rounded-[24px] bg-surface p-6 md:col-span-8 md:p-10">
          <p className="eyebrow text-graphite">{c.sector}</p>
          <dl className="mt-6 grid gap-8 sm:grid-cols-3">
            {[
              ["The problem", c.problem],
              ["What the audit found", c.found],
              ["What we built", c.built],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-rule pt-4">
                <dt className="font-semibold">{k}</dt>
                <dd className="mt-2 text-graphite">{v}</dd>
              </div>
            ))}
          </dl>

          {/* The system, in order */}
          <ol aria-label="How the system works" className="mt-12 grid grid-cols-1 sm:grid-cols-5">
            {c.steps.map((s, i) => (
              <li key={s} className={`border-rule p-4 sm:border-t-4 ${i === c.steps.length - 1 ? "sm:border-orange" : "sm:border-ink"} border-l-4 sm:border-l-0`}>
                <span className="text-sm tabular-nums text-graphite">{i + 1}</span>
                <p className="mt-1 font-semibold leading-snug">{s}</p>
              </li>
            ))}
          </ol>

          {c.image && c.galleryMobile && (
            <ul className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
              {[{ src: c.image, alt: `Screenshot of ${c.name}` }, ...(c.gallery ?? []).slice(0, 2)].map((g) => (
                <li key={g.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/img/${g.src}`} alt={g.alt} loading="lazy" className="block h-auto w-full border border-rule" />
                </li>
              ))}
            </ul>
          )}

          {c.image && !c.galleryMobile && (
            <figure className="mt-10">
              {c.url ? (
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="block border border-rule" aria-label={`Visit ${c.name} (opens in a new tab)`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/img/${c.image}`} alt={c.imageReal ? `Screenshot of ${c.name}` : `${c.name} illustration`} loading="lazy" className="h-auto w-full" />
                </a>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/img/${c.image}`} alt={c.imageReal ? `Screenshot of ${c.name}` : `${c.name} illustration`} loading="lazy" className="block h-auto w-full border border-rule" />
              )}
              {!c.imageReal && <figcaption className="mt-2 text-sm text-graphite">Illustration, not a screenshot.</figcaption>}
            </figure>
          )}

          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-t border-rule pt-5 text-sm">
            <p className="text-graphite">{c.stack.join(", ")}</p>
            <div className="flex flex-wrap items-center gap-6 font-semibold">
              {c.url ? (
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline decoration-orange decoration-2 underline-offset-4">
                  {c.status}
                </a>
              ) : (
                <span>{c.status}</span>
              )}
              <Link href={`/work/${c.id}`} className="text-orange hover:underline">
                Full case study →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
