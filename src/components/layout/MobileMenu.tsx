"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, whatsappDisplay, whatsappLink } from "@/config/site";
import PillButton from "@/components/ui/PillButton";

/** Full-screen dark sheet. Links rise in one by one. Esc closes it. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const wa = whatsappLink();
  const num = whatsappDisplay();

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="flex h-11 items-center gap-2 border border-rule bg-surface px-5 text-sm font-medium text-ink"
      >
        Menu
      </button>

      {mounted && createPortal(
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[80] flex flex-col bg-panel px-6 pb-8 pt-6 text-white transition-[opacity,visibility] duration-500 ease-[var(--ease-out)] lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="mb-10 flex justify-end">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-11 items-center border border-rule bg-surface px-5 text-sm font-medium text-ink"
          >
            Close
          </button>
        </div>
        <ul className="flex-1">
          {site.nav.map((item, i) => (
            <li key={item.href} className="overflow-hidden border-b border-white/10">
              <Link
                href={item.href}
                className="block py-4 text-4xl font-semibold tracking-tight transition-[transform,opacity] duration-700 ease-[var(--ease-out)]"
                style={{
                  transform: open ? "none" : "translateY(100%)",
                  opacity: open ? 1 : 0,
                  transitionDelay: `${80 + i * 60}ms`,
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3">
          <PillButton href={site.bookHref} tone="orange" className="justify-between">
            {site.cta}
          </PillButton>
          {wa && (
            <PillButton href={wa} tone="ghost-dark" className="justify-between">
              WhatsApp {num}
            </PillButton>
          )}
        </div>
      </div>,
      document.body,
      )}
    </div>
  );
}
