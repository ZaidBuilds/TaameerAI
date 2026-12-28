"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";

/** Bottom bar after the hero leaves view; hides again at the booking section. */
export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const book = document.getElementById("book");
    const foot = document.querySelector("footer");
    if (!hero || !book) return;
    const seen = { hero: true, book: false, foot: false };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.target === hero) seen.hero = e.isIntersecting;
          if (e.target === book) seen.book = e.isIntersecting;
          if (e.target === foot) seen.foot = e.isIntersecting;
        });
        setShow(!seen.hero && !seen.book && !seen.foot);
      },
      { threshold: 0 },
    );
    io.observe(hero);
    io.observe(book);
    if (foot) io.observe(foot);
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-3 transition-[transform,opacity] duration-500 ease-[var(--ease-out)] md:px-5 md:pb-4 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-[720px] items-center justify-between gap-3 border border-white/10 bg-[#0a0a0a]/95 py-2 pl-6 pr-2 text-white backdrop-blur-xl">
        <p className="hidden text-sm text-white/70 sm:block">15 minutes. You keep the notes.</p>
        <a
          href={site.bookHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          className="inline-flex h-11 w-full items-center justify-center bg-orange px-6 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-ink sm:w-auto"
        >
          {site.ctaShort}
        </a>
      </div>
    </div>
  );
}
