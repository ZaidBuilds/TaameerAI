"use client";

import { useState } from "react";
import { whatsappLink } from "@/config/site";

const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

type Key = "days" | "calls" | "missed" | "callBuy" | "chats" | "chatLost" | "value" | "hours" | "hourValue";
type Field = { key: Key; label: string; max: number; step?: number; prefix?: string; suffix?: string };

const groups: { title: string; fields: Field[] }[] = [
  {
    title: "Your business",
    fields: [
      { key: "days", label: "Working days a month", max: 31 },
      { key: "value", label: "Average value of one customer", max: 500000, step: 100, prefix: "₹" },
    ],
  },
  {
    title: "Leak 1 · Missed calls",
    fields: [
      { key: "calls", label: "Calls a day", max: 500 },
      { key: "missed", label: "Calls nobody picks up", max: 100, suffix: "%" },
      { key: "callBuy", label: "Of those, would have bought", max: 100, suffix: "%" },
    ],
  },
  {
    title: "Leak 2 · Slow replies",
    fields: [
      { key: "chats", label: "WhatsApp / DM enquiries a day", max: 500 },
      { key: "chatLost", label: "Lost to slow or no reply", max: 100, suffix: "%" },
    ],
  },
  {
    title: "Leak 3 · Manual work",
    fields: [
      { key: "hours", label: "Hours a day on copy-paste, bills, follow-ups", max: 24, step: 0.5 },
      { key: "hourValue", label: "What one hour of your time is worth", max: 100000, step: 50, prefix: "₹" },
    ],
  },
];

/** Three leaks from the Leak Report series. Illustrative: the inputs are the owner's own numbers. */
export function computeLeaks(v: Record<Key, number>) {
  const calls = Math.round(((v.calls * v.missed) / 100) * (v.callBuy / 100) * v.days) * v.value;
  const chats = Math.round(((v.chats * v.chatLost) / 100) * v.days) * v.value;
  const manual = Math.round(v.hours * v.hourValue * v.days);
  return { calls, chats, manual, total: calls + chats + manual };
}

export default function LeakCheck() {
  const [v, setV] = useState<Record<Key, number>>({
    days: 26, value: 1500, calls: 20, missed: 25, callBuy: 40, chats: 15, chatLost: 10, hours: 2, hourValue: 300,
  });
  const leaks = computeLeaks(v);
  const wa = whatsappLink(`Hi Taameer Studio, my Leak Check shows about ${inr(leaks.total)} a month. Can we talk?`);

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
        <p className="text-sm text-graphite">Use your own numbers. This is an estimate, not a promise.</p>
        {/* Phones: the result panel sits above the form, so repeat the live total where the thumb is. */}
        <div className="flex items-center justify-between gap-4 border border-ink bg-ink p-4 text-sheet lg:hidden">
          <span className="text-sm text-sheet/75">Your leak</span>
          <span className="text-2xl font-semibold tabular-nums">{inr(leaks.total)}<span className="text-sm font-normal text-sheet/75"> / month</span></span>
        </div>
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center bg-orange px-6 font-semibold text-[#15171a] lg:hidden"
          >
            Fix my biggest leak — WhatsApp us
          </a>
        )}
      </form>
      <div className="order-first flex flex-col justify-between bg-ink p-6 text-sheet md:p-8 lg:order-none lg:sticky lg:top-0 lg:self-start" aria-live="polite">
        <div>
          <p className="text-sm font-semibold text-orange">Estimated leak</p>
          <p className="display mt-4 text-[clamp(2.5rem,5vw,4.5rem)] tabular-nums">{inr(leaks.total)}</p>
          <p className="mt-1 text-sheet/75">per month · {inr(leaks.total * 12)} a year</p>
          <dl className="mt-8 border-t border-sheet/25">
            {[
              ["Missed calls", leaks.calls],
              ["Slow replies", leaks.chats],
              ["Manual work", leaks.manual],
            ].map(([label, n]) => (
              <div key={label as string} className="flex justify-between gap-4 border-b border-sheet/20 py-3">
                <dt className="text-sheet/75">{label}</dt>
                <dd className="font-semibold tabular-nums">{inr(n as number)}</dd>
              </div>
            ))}
          </dl>
        </div>
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 items-center justify-center bg-orange px-6 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5"
          >
            Fix my biggest leak — WhatsApp us
          </a>
        )}
      </div>
    </div>
  );
}
