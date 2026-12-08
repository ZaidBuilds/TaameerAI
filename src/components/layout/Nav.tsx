"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, whatsappLink } from "@/config/site";
import Logo from "@/components/layout/Logo";
import { WhatsAppIcon } from "@/components/interactive/WhatsAppButton";
import PillButton from "@/components/ui/PillButton";
import MobileMenu from "@/components/layout/MobileMenu";

/** Transparent at the top. After 40px it shrinks into a floating pill. */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const wa = whatsappLink();

  useEffect(() => {
    // One read per frame at most; React skips the render when the value is unchanged.
    let raf = 0;
    const read = () => {
      raf = 0;
      setScrolled(window.scrollY > 40);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-16 items-center justify-between gap-6 rounded-full pl-5 pr-2 transition-[max-width,background-color,box-shadow] duration-500 ease-[var(--ease-out)] ${
          scrolled
            ? "max-w-[1100px] bg-white/95 shadow-[0_8px_30px_-12px_rgba(11,12,14,0.18)] ring-1 ring-black/5 lg:bg-white/80 lg:backdrop-blur-xl"
            : "max-w-[1400px] bg-transparent"
        }`}
      >
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 text-[0.9375rem] lg:flex">
          {site.nav.map((item) => {
            const base = item.href.split("#")[0];
            const on = base.length > 1 && pathname.startsWith(base);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={on ? "page" : undefined}
                  className={`rounded-full px-4 py-2 transition-colors duration-300 hover:bg-surface ${on ? "text-ink" : "text-graphite hover:text-ink"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={wa ?? "/whatsapp"}
            {...(wa ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label="Message us on WhatsApp"
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-rule transition-colors hover:border-ink sm:flex"
          >
            <WhatsAppIcon size={18} />
          </a>
          {/* max-sm:hidden, not `hidden sm:inline-flex`: PillButton's base inline-flex beats a plain `hidden`. */}
          <PillButton href={site.bookHref} className="min-h-11 max-sm:hidden">
            {site.ctaShort}
          </PillButton>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
