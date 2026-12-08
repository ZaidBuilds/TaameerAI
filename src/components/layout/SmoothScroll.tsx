"use client";

import { useEffect } from "react";
import { afterIdle } from "@/lib/afterIdle";

/**
 * Lenis synced to GSAP's ticker. Off under reduced motion and on touch screens,
 * where Lenis does not smooth touch scrolling anyway and would only add a
 * per-frame loop. The libraries load only after the page is idle.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;

    let cancelled = false;
    let cleanup = () => {};

    const cancelIdle = afterIdle(async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ lerp: 0.12 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const onClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
        const id = a?.getAttribute("href");
        if (!id || id === "#") return;
        const el = document.querySelector<HTMLElement>(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -64 });
        history.replaceState(null, "", id);
      };
      document.addEventListener("click", onClick);

      cleanup = () => {
        document.removeEventListener("click", onClick);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      cancelIdle();
      cleanup();
    };
  }, []);

  return null;
}
