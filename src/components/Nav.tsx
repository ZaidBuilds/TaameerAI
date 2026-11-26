import Link from "next/link";
import { site, whatsappDisplay, whatsappLink } from "@/config/site";
import Logo from "./Logo";
import { WhatsAppIcon } from "./WhatsAppButton";

export default function Nav() {
  const wa = whatsappLink();
  const num = whatsappDisplay();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rule bg-sheet/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Logo />
        </Link>

        <ul className="hidden gap-8 text-sm text-graphite lg:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-ink">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          {wa ? (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={num ? `WhatsApp ${num}` : "Message on WhatsApp"}
              className="hidden min-h-11 items-center gap-2 border border-ink px-4 text-sm font-semibold transition-colors hover:bg-ink hover:text-sheet md:inline-flex"
            >
              <WhatsAppIcon size={16} />
              <span>{num ?? "WhatsApp"}</span>
            </a>
          ) : (
            <Link
              href="/whatsapp"
              className="hidden min-h-11 items-center gap-2 border border-ink px-4 text-sm font-semibold transition-colors hover:bg-ink hover:text-sheet md:inline-flex"
            >
              <WhatsAppIcon size={16} />
              <span>WhatsApp</span>
            </Link>
          )}

          <Link
            href={site.bookHref}
            className="hidden min-h-11 items-center bg-ink px-5 text-sm font-semibold text-sheet transition-colors hover:bg-orange hover:text-[#15171a] active:translate-y-px sm:inline-flex"
          >
            {site.ctaShort}
          </Link>

          {/* Mobile menu: native <details>, works without JS. */}
          <details className="group relative lg:hidden">
            <summary className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center border border-ink px-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Menu</span>
              <span className="hidden group-open:inline">Close</span>
            </summary>
            <div className="absolute right-0 top-[calc(100%+0.75rem)] w-64 border border-ink bg-sheet p-2 shadow-[6px_6px_0_0_var(--ink)]">
              <ul>
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex min-h-11 items-center px-3 hover:bg-ink hover:text-sheet">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex min-h-11 items-center justify-center gap-2 border border-ink px-4 text-sm font-semibold hover:bg-ink hover:text-sheet"
                >
                  <WhatsAppIcon size={16} />
                  <span>{num ?? "WhatsApp"}</span>
                </a>
              ) : (
                <Link
                  href="/whatsapp"
                  className="mt-2 flex min-h-11 items-center justify-center gap-2 border border-ink px-4 text-sm font-semibold hover:bg-ink hover:text-sheet"
                >
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp</span>
                </Link>
              )}
              <Link
                href={site.bookHref}
                className="mt-2 flex min-h-12 items-center justify-center bg-orange px-4 font-semibold text-[#15171a]"
              >
                {site.ctaShort}
              </Link>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
