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
    const paint = (now: number) => {
      if (!timeEl.current || !caughtEl.current || !head.current) return;
      let caught = 0;
      ticks.forEach((el, i) => {
        const c = calls[i];
        const reached = c.t <= now;
        el.dataset.state = !reached ? "future" : c.missed ? "caught" : "desk";
        if (reached && c.missed) caught++;
      });
      timeEl.current.textContent = clock(now);
      caughtEl.current.textContent = String(caught);
      head.current.style.left = `${pct(now)}%`;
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
      const st = ScrollTrigger.create({
        trigger: wrap.current,
        start: "top top",
        end: "+=180%",
        pin: true,
        scrub: true,
        onUpdate: (self) => paint(DAY_START + self.progress * (DAY_END - DAY_START)),
      });
      kill = () => st.kill();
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

        <div className="relative mt-16 h-28" role="img" aria-label={`Timeline of ${calls.length} enquiries from 08:00 to 23:00. ${missedTotal} would be missed while you are busy or closed; Taameer catches all of them.`}>
          <div className="absolute inset-x-0 top-1/2 h-px bg-ink" />
          {calls.map((c) => (
            <span
              key={c.t}
              data-call
              data-state="future"
              style={{ left: `${pct(c.t)}%` }}
              className="absolute top-1/2 h-12 w-[3px] -translate-x-1/2 -translate-y-1/2 transition-[background-color,height] duration-200 data-[state=caught]:h-20 data-[state=caught]:bg-orange data-[state=desk]:bg-ink data-[state=future]:bg-rule"
            />
          ))}
          <div ref={head} className="absolute inset-y-0 w-px bg-orange" style={{ left: "0%" }} />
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
