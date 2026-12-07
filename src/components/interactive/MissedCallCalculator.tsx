"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/config/site";

const DAYS = 26; // clinic days per month
const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

type Field = { key: "calls" | "missed" | "newPct" | "value"; label: string; min: number; max: number; step: number; suffix?: string; prefix?: string };

const fields: Field[] = [
  { key: "calls", label: "Calls your clinic gets per day", min: 1, max: 300, step: 1 },
  { key: "missed", label: "Share of calls nobody picks up", min: 0, max: 100, step: 1, suffix: "%" },
  { key: "newPct", label: "Of those, share who would have booked", min: 0, max: 100, step: 1, suffix: "%" },
  { key: "value", label: "Average first-visit value", min: 0, max: 200000, step: 100, prefix: "₹" },
];

/** Missed calls × booking share × visit value × clinic days. Illustrative, inputs are the clinic's own. */
export default function MissedCallCalculator() {
  const [v, setV] = useState({ calls: 18, missed: 30, newPct: 50, value: 1500 });

  const missedPerDay = (v.calls * v.missed) / 100;
  const lostPatients = Math.round(missedPerDay * (v.newPct / 100) * DAYS);
  const monthly = lostPatients * v.value;

  return (
    <div className="grid gap-px border border-ink bg-ink md:grid-cols-2">
      <form className="grid gap-6 bg-sheet p-6 md:p-8" onSubmit={(e) => e.preventDefault()}>
        {fields.map((f) => (
          <label key={f.key} className="block">
            <span className="font-semibold">{f.label}</span>
            <span className="mt-2 flex items-center border border-ink focus-within:ring-2 focus-within:ring-orange">
              {f.prefix && <span className="pl-4 text-graphite">{f.prefix}</span>}
              <input
                type="number"
                inputMode="numeric"
                min={f.min}
                max={f.max}
                step={f.step}
                value={v[f.key]}
                onChange={(e) => {
                  const n = Math.min(f.max, Math.max(f.min, Number(e.target.value) || 0));
                  setV((s) => ({ ...s, [f.key]: n }));
                }}
                className="min-h-12 w-full bg-transparent px-4 text-lg font-semibold tabular-nums outline-none"
              />
              {f.suffix && <span className="pr-4 text-graphite">{f.suffix}</span>}
            </span>
          </label>
        ))}
        <p className="text-sm text-graphite">Based on {DAYS} clinic days a month. Use your own numbers. This is an estimate, not a promise.</p>
      </form>

      <div className="flex flex-col justify-between bg-ink p-6 text-sheet md:p-8" aria-live="polite">
        <div>
          <p className="text-sm font-semibold text-orange">Estimated loss from missed calls</p>
          <p className="display mt-4 text-[clamp(2.5rem,5vw,4.5rem)] tabular-nums">{inr(monthly)}</p>
          <p className="mt-1 text-sheet/75">per month</p>
          <dl className="mt-8 border-t border-sheet/25">
            <div className="flex justify-between gap-4 border-b border-sheet/20 py-3">
              <dt className="text-sheet/75">Missed calls a day</dt>
              <dd className="font-semibold tabular-nums">{missedPerDay.toFixed(1)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-sheet/20 py-3">
              <dt className="text-sheet/75">Patients lost a month</dt>
              <dd className="font-semibold tabular-nums">{lostPatients}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-sheet/20 py-3">
              <dt className="text-sheet/75">Per year</dt>
              <dd className="font-semibold tabular-nums text-orange">{inr(monthly * 12)}</dd>
            </div>
          </dl>
        </div>
        <Link
          href={site.bookHref}
          className="mt-8 inline-flex min-h-12 items-center justify-center bg-orange px-6 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5"
        >
          Get a free missed-call audit
        </Link>
      </div>
    </div>
  );
}
