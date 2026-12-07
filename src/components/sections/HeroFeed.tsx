"use client";

import { useEffect, useState } from "react";

// What a Taameer system does while the owner sleeps. Illustrative.
const events = [
  { tag: "Voice", text: "Call answered, appointment booked", time: "23:14" },
  { tag: "WhatsApp", text: "Price question answered in 6s", time: "23:21" },
  { tag: "Flow", text: "New lead added to CRM", time: "23:22" },
  { tag: "Web", text: "Booking form filled from Google", time: "23:40" },
  { tag: "Flow", text: "Invoice sent and logged", time: "00:05" },
  { tag: "WhatsApp", text: "Follow-up sent to 12 leads", time: "08:00" },
] as const;

const SHOW = 4;

/** Feed of system events. A new one slides in on top every 2.4s. */
export default function HeroFeed() {
  const [head, setHead] = useState(0);
  const [run, setRun] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRun(true);
  }, []);

  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => {
      if (document.visibilityState === "visible") setHead((h) => (h + 1) % events.length);
    }, 2400);
    return () => clearInterval(t);
  }, [run]);

  const rows = Array.from({ length: SHOW }, (_, k) => {
    const idx = (head - k + events.length * 2) % events.length;
    return { ...events[idx], key: `${idx}-${head - k}`, k };
  });

  return (
    <div
      role="img"
      aria-label="Example: a Taameer system answering calls, replying on WhatsApp and updating the CRM overnight."
      className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-2 pb-3">
        <p className="eyebrow inline-flex items-center gap-2 text-white/60">
          <span className="relative flex h-1.5 w-1.5">
            <span className="ping absolute inset-0 rounded-full bg-[#3ddc84] opacity-70" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-[#3ddc84]" />
          </span>
          System live
        </p>
        <p className="eyebrow text-white/40">Tonight</p>
      </div>
      <ul className="space-y-2">
        {rows.map((r) => (
          <li
            key={r.key}
            className="feed-row flex items-center gap-3 rounded-2xl bg-white/[0.06] px-4 py-3"
            style={{ opacity: 1 - r.k * 0.2 }}
          >
            <span className="eyebrow w-[4.5rem] shrink-0 text-orange">{r.tag}</span>
            <span className="flex-1 truncate text-[0.9375rem] text-white">{r.text}</span>
            <span className="font-mono text-xs tabular-nums text-white/40">{r.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
