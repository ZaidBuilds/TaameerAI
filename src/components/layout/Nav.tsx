"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/config/site";
import Logo from "@/components/layout/Logo";
import PillButton from "@/components/ui/PillButton";
import MobileMenu from "@/components/layout/MobileMenu";

/** Fixed bar. After 40px it gains a dark glass edge. */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-5 transition-[background-color,border-color] duration-500 md:px-8 ${
          scrolled ? "border-b border-rule bg-[#0a0a0a]/90 backdrop-blur-xl" : "bg-transparent"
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
                  className={`px-3 py-2 transition-colors duration-300 hover:text-ink ${on ? "text-ink" : "text-graphite"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <PillButton href={site.bookHref} className="!hidden min-h-11 lg:!inline-flex">
            {site.ctaShort}
          </PillButton>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
