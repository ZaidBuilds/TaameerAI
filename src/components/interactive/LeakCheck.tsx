"use client";

import { useState } from "react";
import { site } from "@/config/site";

const usd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

type Key = "clients" | "leads" | "unqualified" | "onboardHours" | "reportHours" | "hourValue";
type Field = { key: Key; label: string; max: number; step?: number; prefix?: string; suffix?: string };

const groups: { title: string; fields: Field[] }[] = [
  {
    title: "Your agency",
    fields: [
      { key: "clients", label: "Retainer clients", max: 80 },
      { key: "hourValue", label: "What one hour of delivery time is worth", max: 500, step: 5, prefix: "$" },
    ],
  },
  {
    title: "Leak 1 · Unqualified first calls",
    fields: [
      { key: "leads", label: "Inbound leads a week", max: 200 },
      { key: "unqualified", label: "First calls that start without a brief", max: 100, suffix: "%" },
    ],
  },
  {
    title: "Leak 2 · Manual onboarding",
    fields: [{ key: "onboardHours", label: "Hours to open one new client workspace", max: 40, step: 0.5 }],
  },
  {
    title: "Leak 3 · Weekly reporting",
    fields: [{ key: "reportHours", label: "Hours to assemble one client report", max: 12, step: 0.25 }],
  },
];

/** Illustrative ops cost. Inputs are the agency's own numbers. */
export function computeLeaks(v: Record<Key, number>) {
  const intake = Math.round(v.leads * (v.unqualified / 100) * 0.33 * v.hourValue * 4);
  const onboard = Math.round(v.onboardHours * v.hourValue * Math.max(1, Math.round(v.clients / 6)));
  const reporting = Math.round(v.clients * v.reportHours * v.hourValue * 4);
  return { intake, onboard, reporting, total: intake + onboard + reporting };
}

export default function LeakCheck() {
  const [v, setV] = useState<Record<Key, number>>({
    clients: 12, leads: 40, unqualified: 30, onboardHours: 4, reportHours: 1.5, hourValue: 80,
  });
  const leaks = computeLeaks(v);

  return (
    <div className="grid gap-px border border-ink bg-ink lg:grid-cols-[1.4fr_1fr]">
      <form className="grid gap-8 bg-sheet p-6 md:p-8" onSubmit={(e) => e.preventDefault()}>
        {groups.map((g) => (
          <fieldset key={g.title} className="grid gap-4">
            <legend className="mb-2 text-sm font-semibold text-orange">{g.title}</legend>
            {g.fields.map((f) => (
              <label key={f.key} className="block">
                <span className="font-semibold">{f.label}</span>
                <span className="mt-2 flex items-center border border-ink focus-within:ring-2 focus-within:ring-orange">
                  {f.prefix && <span className="pl-4 text-graphite">{f.prefix}</span>}
                  <input
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={f.max}
                    step={f.step ?? 1}
                    value={v[f.key]}
                    onChange={(e) => {
                      const n = Math.min(f.max, Math.max(0, Number(e.target.value) || 0));
                      setV((s) => ({ ...s, [f.key]: n }));
                    }}
                    className="min-h-12 w-full bg-transparent px-4 text-lg font-semibold tabular-nums outline-none"
                  />
                  {f.suffix && <span className="pr-4 text-graphite">{f.suffix}</span>}
                </span>
              </label>
            ))}
          </fieldset>
        ))}
        <p className="text-sm text-graphite">Use your own numbers. This is an estimate, not a promise. Onboarding assumes about one new client for every six retainers in a month.</p>
        <div className="flex items-center justify-between gap-4 border border-ink bg-ink p-4 text-sheet lg:hidden">
          <span className="text-sm text-sheet/75">Your ops cost</span>
          <span className="text-2xl font-semibold tabular-nums">{usd(leaks.total)}<span className="text-sm font-normal text-sheet/75"> / month</span></span>
        </div>
        <a
          href={site.bookHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center bg-orange px-6 font-semibold text-[#0a0a0a] lg:hidden"
        >
          {site.cta}
        </a>
      </form>
      <div className="order-first flex flex-col justify-between bg-ink p-6 text-sheet md:p-8 lg:order-none lg:sticky lg:top-0 lg:self-start" aria-live="polite">
        <div>
          <p className="text-sm font-semibold text-orange">Estimated monthly ops cost</p>
          <p className="display mt-4 text-[clamp(2.5rem,5vw,4.5rem)] tabular-nums">{usd(leaks.total)}</p>
          <p className="mt-1 text-sheet/75">per month · {usd(leaks.total * 12)} a year</p>
          <dl className="mt-8 border-t border-sheet/25">
            {[
              ["Unqualified first calls", leaks.intake],
              ["Manual onboarding", leaks.onboard],
              ["Weekly reporting", leaks.reporting],
            ].map(([label, n]) => (
              <div key={label as string} className="flex justify-between gap-4 border-b border-sheet/20 py-3">
                <dt className="text-sheet/75">{label}</dt>
                <dd className="font-semibold tabular-nums">{usd(n as number)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <a
          href={site.bookHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-12 items-center justify-center bg-orange px-6 font-semibold text-[#0a0a0a] transition-transform hover:-translate-y-0.5"
        >
          {site.cta}
        </a>
      </div>
    </div>
  );
}
