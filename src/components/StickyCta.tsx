"use client";

import { useEffect, useState } from "react";
import { site, whatsappLink } from "@/config/site";

const wa = whatsappLink();

/** Bottom bar after the hero leaves view; hides again at the booking section. */
export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const book = document.getElementById("book");
    if (!hero || !book) return;
    const seen = { hero: true, book: false };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.target === hero) seen.hero = e.isIntersecting;
          if (e.target === book) seen.book = e.isIntersecting;
        });
        setShow(!seen.hero && !seen.book);
      },
      { threshold: 0 },
    );
    io.observe(hero);
    io.observe(book);
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-ink bg-sheet/95 backdrop-blur transition-transform duration-300 ease-out ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3 md:px-8">
        <p className="hidden text-sm text-graphite md:block">Free, 30 minutes, and you keep the written plan.</p>
        <div className="flex w-full gap-3 md:w-auto">
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={show ? 0 : -1}
              className="inline-flex min-h-12 shrink-0 items-center justify-center border border-ink px-4 font-semibold"
            >
              WhatsApp
            </a>
          )}
          <a
            href="#book"
            tabIndex={show ? 0 : -1}
            className="inline-flex min-h-12 w-full items-center justify-center bg-orange px-6 font-semibold text-[#15171a] md:w-auto"
          >
            {site.cta}
          </a>
        </div>
      </div>
    </div>
  );
}
