"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR = "[data-reveal], [data-reveal-group], .line";

/**
 * One observer for the whole site. Any element with data-reveal,
 * data-reveal-group or class "line" gets data-in="true" when it enters
 * the viewport. CSS in globals.css does the animation. Runs once per element.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const show = (el: Element) => el.setAttribute("data-in", "true");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      document.querySelectorAll(SELECTOR).forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          show(e.target);
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );

    const watch = () =>
      document.querySelectorAll(`${SELECTOR}`).forEach((el) => {
        if (el.getAttribute("data-in") !== "true") io.observe(el);
      });

    watch();
    // Content added later (tabs, client lists) gets picked up too.
    // Batched to one scan per frame, and only when added nodes could need it.
    let raf = 0;
    const mo = new MutationObserver((records) => {
      if (raf) return;
      const relevant = records.some((r) =>
        Array.from(r.addedNodes).some(
          (n) => n instanceof Element && (n.matches(SELECTOR) || n.querySelector(SELECTOR) !== null),
        ),
      );
      if (relevant) raf = requestAnimationFrame(() => {
        raf = 0;
        watch();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
