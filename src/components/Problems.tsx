"use client";

import { useState } from "react";
import { Plus } from "@phosphor-icons/react";

const problems = [
  {
    p: "Leads message at night. Nobody replies.",
    fix: "A WhatsApp agent replies in seconds, asks the right questions and books the call.",
    service: "WhatsApp and chat agents",
  },
  {
    p: "Calls go to voicemail.",
    fix: "A voice agent answers every call, books into your calendar and sends the confirmation.",
    service: "AI voice agents",
  },
  {
    p: "Your team copies data between five tools.",
    fix: "One n8n workflow moves forms, CRM, sheets and invoices without anyone touching them.",
    service: "Workflow automation",
  },
  {
    p: "Customers ask the same twenty questions.",
    fix: "An agent trained on your documents answers with sources and hands hard cases to a human.",
    service: "Custom AI agents",
  },
  {
    p: "The website looks fine but brings in nothing.",
    fix: "A fast site with a chat agent, instant booking and lead tracking built in.",
    service: "AI-powered web apps",
  },
];

export default function Problems() {
  const [open, setOpen] = useState(0);

  return (
    <section aria-labelledby="problems-title" className="border-t border-rule">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-32">
        <h2 id="problems-title" className="display max-w-[16ch] text-[clamp(2.25rem,5vw,4.75rem)]">
          Sound familiar?
        </h2>
        <ul className="mt-14 border-t border-ink">
          {problems.map((x, i) => {
            const on = open === i;
            return (
              <li key={x.p} className="border-b border-rule">
                <button
                  aria-expanded={on}
                  aria-controls={`fix-${i}`}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="grid w-full grid-cols-[1fr_auto] items-center gap-6 py-6 text-left md:py-8"
                >
                  <span className={`text-[clamp(1.5rem,3.2vw,3rem)] font-semibold leading-tight tracking-tight transition-colors ${on ? "text-ink" : "text-graphite hover:text-ink"}`}>
                    {x.p}
                  </span>
                  <Plus size={28} aria-hidden className={`text-orange transition-transform duration-300 ${on ? "rotate-45" : ""}`} />
                </button>
                <div
                  id={`fix-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-4 pb-8 md:grid-cols-12">
                      <p className="text-lg md:col-span-7 md:col-start-1">{x.fix}</p>
                      <p className="text-sm font-semibold text-graphite md:col-span-4 md:col-start-9 md:text-right">{x.service}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
