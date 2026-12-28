"use client";

import { useEffect, useState } from "react";

const events = [
  { tag: "Intake", text: "Lead scored, call booked", time: "23:14" },
  { tag: "Intake", text: "Brief attached to the calendar", time: "23:21" },
  { tag: "Onboard", text: "Workspace opened for a new client", time: "23:22" },
  { tag: "Onboard", text: "Access request sent", time: "23:40" },
  { tag: "Report", text: "Weekly numbers pulled", time: "00:05" },
  { tag: "Report", text: "Report ready for review", time: "08:00" },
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
      aria-label="Example: a Pellworth system scoring leads, opening client workspaces, and preparing weekly reports."
      className="min-w-0 overflow-hidden border border-white/10 bg-white/[0.03] p-4"
    >
      <div className="flex items-center justify-between px-2 pb-3">
        <p className="eyebrow inline-flex items-center gap-2 text-white/60">
          <span className="relative flex h-1.5 w-1.5">
            <span className="ping absolute inset-0 rounded-full bg-orange opacity-70" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-orange" />
          </span>
          System live
        </p>
        <p className="eyebrow text-white/40">Tonight</p>
      </div>
      <ul className="space-y-2">
        {rows.map((r) => (
          <li
            key={r.key}
            className="feed-row flex min-w-0 items-center gap-3 border border-white/10 bg-white/[0.04] px-4 py-3"
            style={{ opacity: 1 - r.k * 0.2 }}
          >
            <span className="eyebrow w-[4.25rem] shrink-0 text-orange">{r.tag}</span>
            <span className="min-w-0 flex-1 text-[0.9375rem] leading-snug text-white">{r.text}</span>
            <span className="font-mono text-xs tabular-nums text-white/40">{r.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
