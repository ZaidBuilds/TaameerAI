"use client";

import { useEffect, useRef } from "react";
import { afterIdle } from "@/lib/afterIdle";
import { calls, missedTotal, pct, clock, DAY_START, DAY_END } from "./dayData";

const hours = [8, 11, 14, 17, 20, 23];

export default function DayScrubber() {
  const wrap = useRef<HTMLElement>(null);
  const timeEl = useRef<HTMLSpanElement>(null);
  const caughtEl = useRef<HTMLSpanElement>(null);
  const head = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ticks = Array.from(wrap.current!.querySelectorAll<HTMLElement>("[data-call]"));
    // Only touch the DOM when a value changes, and move the head with transform,
    // so scrubbing never forces layout on each scroll frame.
    let lastClock = "";
    let lastCaught = -1;
    const paint = (now: number) => {
      if (!timeEl.current || !caughtEl.current || !head.current) return;
      let caught = 0;
      ticks.forEach((el, i) => {
        const c = calls[i];
        const reached = c.t <= now;
        const state = !reached ? "future" : c.missed ? "caught" : "desk";
        if (el.dataset.state !== state) el.dataset.state = state;
        if (reached && c.missed) caught++;
      });
      const t = clock(now);
      if (t !== lastClock) timeEl.current.textContent = lastClock = t;
      if (caught !== lastCaught) caughtEl.current.textContent = String((lastCaught = caught));
      head.current.style.setProperty("--p", String(pct(now)));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(DAY_END);
      return;
    }

    paint(DAY_START);

    // GSAP loads after the page is idle so the pin never blocks first paint.
    let cancelled = false;
    let kill = () => {};
    const cancelIdle = afterIdle(async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !wrap.current) return;
      gsap.registerPlugin(ScrollTrigger);
      // Phones resize the viewport as the address bar hides; don't recalc pins for that.
      ScrollTrigger.config({ ignoreMobileResize: true });
      const onUpdate = (self: { progress: number }) => paint(DAY_START + self.progress * (DAY_END - DAY_START));
      const mm = gsap.matchMedia();
      // Desktop: pin the section and scrub the day.
      mm.add("(min-width: 768px)", () => {
        ScrollTrigger.create({ trigger: wrap.current, start: "top top", end: "+=180%", pin: true, scrub: true, onUpdate });
      });
      // Phones: no pin (pinning fights touch scrolling). The day plays as the section passes.
      mm.add("(max-width: 767px)", () => {
        ScrollTrigger.create({ trigger: wrap.current, start: "top 75%", end: "bottom 85%", scrub: true, onUpdate });
      });
      kill = () => mm.revert();
    });

    return () => {
      cancelled = true;
      cancelIdle();
      kill();
    };
  }, []);

  return (
    <section ref={wrap} aria-labelledby="day-title" className="flex min-h-[100dvh] flex-col justify-center">
      <div className="mx-auto w-full max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="day-title" className="display text-[clamp(2.25rem,5vw,4.75rem)] md:col-span-7">
            One business. One day. {missedTotal} enquiries you&rsquo;d have missed.
          </h2>
          <dl className="grid grid-cols-2 gap-6 md:col-span-5 md:self-end">
            <div>
              <dt className="text-sm text-graphite">Time</dt>
              <dd className="display text-[clamp(3rem,7vw,6.5rem)] tabular-nums">
                <span ref={timeEl}>08:00</span>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-graphite">Caught by Taameer</dt>
              <dd className="display text-[clamp(3rem,7vw,6.5rem)] tabular-nums text-orange">
                <span ref={caughtEl}>0</span>
                <span className="text-graphite">/{missedTotal}</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="@container relative mt-16 h-28" role="img" aria-label={`Timeline of ${calls.length} enquiries from 08:00 to 23:00. ${missedTotal} would be missed while you are busy or closed; Taameer catches all of them.`}>
          <div className="absolute inset-x-0 top-1/2 h-px bg-ink" />
          {calls.map((c) => (
            <span
              key={c.t}
              data-call
              data-state="future"
              style={{ left: `${pct(c.t)}%` }}
              className="absolute top-1/2 h-20 w-[3px] -translate-x-1/2 -translate-y-1/2 scale-y-60 transition-[background-color,scale] duration-200 data-[state=caught]:scale-y-100 data-[state=caught]:bg-orange data-[state=desk]:bg-ink data-[state=future]:bg-rule"
            />
          ))}
          {/* 1cqw = 1% of the timeline's width, so --p (0–100) maps straight onto it. */}
          <div
            ref={head}
            className="absolute inset-y-0 left-0 w-px bg-orange will-change-transform"
            style={{ transform: "translate3d(calc(var(--p, 0) * 1cqw), 0, 0)" }}
          />
          {hours.map((h) => (
            <span
              key={h}
              className={`absolute -bottom-6 text-xs tabular-nums text-graphite sm:text-sm ${
                h === hours[0] ? "translate-x-0" : h === hours[hours.length - 1] ? "-translate-x-full" : "-translate-x-1/2"
              } ${h % 6 === 2 ? "" : "hidden sm:inline"}`}
              style={{ left: `${pct(h * 60)}%` }}
            >
              {String(h).padStart(2, "0")}:00
            </span>
          ))}
        </div>

        <p className="mt-16 flex flex-wrap gap-x-8 gap-y-2 text-sm text-graphite">
          <span><span className="mr-2 inline-block h-3 w-[3px] bg-ink align-middle" />You answered in time</span>
          <span><span className="mr-2 inline-block h-3 w-[3px] bg-orange align-middle" />Busy, closed or after hours. Taameer caught it.</span>
          <span>Example day, illustrative.</span>
        </p>
      </div>
    </section>
  );
}
