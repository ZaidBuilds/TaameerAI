"use client";

import { useState } from "react";
import { site } from "@/config/site";

const usd = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

/** Illustrative cost of unqualified first calls. Kept for any page that still mounts a calculator. */
export default function MissedCallCalculator() {
  const [leads, setLeads] = useState(40);
  const [unqualified, setUnqualified] = useState(30);
  const [hourValue, setHourValue] = useState(80);
  const weekly = Math.round(leads * (unqualified / 100) * 0.33 * hourValue);
  const monthly = weekly * 4;

  return (
    <div className="grid gap-8 border border-ink p-6 md:grid-cols-2 md:p-8">
      <div className="grid gap-4">
        <label className="block">
          <span className="font-semibold">Inbound leads a week</span>
          <input type="number" min={1} max={200} value={leads} onChange={(e) => setLeads(Number(e.target.value) || 0)} className="mt-2 min-h-12 w-full border border-ink bg-transparent px-4" />
        </label>
        <label className="block">
          <span className="font-semibold">First calls that start without a brief</span>
          <input type="number" min={0} max={100} value={unqualified} onChange={(e) => setUnqualified(Number(e.target.value) || 0)} className="mt-2 min-h-12 w-full border border-ink bg-transparent px-4" />
        </label>
        <label className="block">
          <span className="font-semibold">Hourly cost of delivery time</span>
          <input type="number" min={0} max={500} value={hourValue} onChange={(e) => setHourValue(Number(e.target.value) || 0)} className="mt-2 min-h-12 w-full border border-ink bg-transparent px-4" />
        </label>
        <p className="text-sm text-graphite">Illustrative. Assumes 20 minutes spent re-asking questions the form already answered.</p>
      </div>
      <div>
        <p className="text-sm font-semibold text-orange">Estimated cost</p>
        <p className="mt-3 text-4xl font-semibold tabular-nums">{usd(monthly)}<span className="text-base font-normal text-graphite"> / month</span></p>
        <a href={site.bookHref} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center bg-orange px-6 font-semibold text-[#0a0a0a]">
          {site.cta}
        </a>
      </div>
    </div>
  );
}
