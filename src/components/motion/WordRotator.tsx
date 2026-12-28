"use client";

import { useEffect, useState } from "react";

/**
 * Cycles words in place. All words sit in one grid cell, so the width
 * fits the longest word and nothing jumps. Screen readers get the first word only.
 * Stops under prefers-reduced-motion and while the tab is hidden.
 */
export default function WordRotator({
  words,
  interval = 2600,
  className = "",
}: {
  words: readonly string[];
  interval?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);
  const [run, setRun] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRun(document.visibilityState === "visible");
    const onVis = () => setRun(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!run) return;
    const t = setTimeout(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearTimeout(t);
  }, [i, run, interval, words.length]);

  return (
    <span className={`relative inline-grid overflow-hidden pb-[0.08em] align-bottom ${className}`}>
      <span className="sr-only absolute">{words[0]}</span>
      {words.map((w, n) => {
        const state = n === i ? "on" : n === (i - 1 + words.length) % words.length ? "out" : "next";
        return (
          <span
            key={w}
            aria-hidden
            className="col-start-1 row-start-1 whitespace-nowrap transition-[transform,opacity] duration-700 ease-[var(--ease-out)]"
            style={{
              transform: state === "on" ? "none" : state === "out" ? "translate3d(0,-100%,0)" : "translate3d(0,100%,0)",
              opacity: state === "on" ? 1 : 0,
              transitionDuration: state === "next" ? "0ms" : undefined,
            }}
          >
            {w}
          </span>
        );
      })}
    </span>
  );
}
