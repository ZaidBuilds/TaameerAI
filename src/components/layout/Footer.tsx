import Link from "next/link";
import { site, whatsappLink, whatsappDisplay } from "@/config/site";
import { pillarsWithProducts } from "@/config/products";
import Logo from "@/components/layout/Logo";
import PillButton from "@/components/ui/PillButton";

const company = [
  { label: "All systems", href: "/services" },
  { label: "Agencies", href: "/industries" },
  { label: "Recruiting", href: "/industries/recruiting" },
  { label: "Ops cost check", href: "/leak-check" },
  { label: "Case studies", href: "/work" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Articles", href: "/articles" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const wa = whatsappLink();
  const waText = whatsappDisplay();
  const groups = pillarsWithProducts();
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-12 pt-16 md:grid-cols-12 md:px-8 md:pt-20">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-6 max-w-[18ch] font-display text-3xl font-bold uppercase leading-none tracking-tight">
            Production systems for the work between clients.
          </p>
          <PillButton href={site.bookHref} tone="orange" className="mt-8">
            {site.cta}
          </PillButton>
        </div>

        <nav aria-label="Systems" className="grid gap-8 sm:grid-cols-2 md:col-span-4">
          {groups.map((g) => (
            <div key={g.id}>
              <p className="eyebrow text-white/40">{"//"} {g.name}</p>
              <ul className="mt-5 space-y-2.5 text-white/75">
                {g.products.map((p) => (
                  <li key={p.id}>
                    <Link href={`/services/${p.slug}`} className="transition-colors hover:text-orange">{p.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <nav aria-label="Company" className="md:col-span-2">
          <p className="eyebrow text-white/40">{"//"} Company</p>
          <ul className="mt-5 space-y-2.5 text-white/75">
            {company.map((c) => (
              <li key={c.label}>
                <Link href={c.href} className="transition-colors hover:text-orange">{c.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="eyebrow text-white/40">{"//"} Contact</p>
          <ul className="mt-5 space-y-2.5 text-white/75">
            {wa && waText && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-orange">WhatsApp {waText}</a>
              </li>
            )}
            <li><a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-orange">{site.email}</a></li>
            <li><a href={site.bookHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-orange">{site.cta}</a></li>
          </ul>
        </div>
      </div>

      <div aria-hidden className="mx-auto max-w-[1400px] overflow-hidden px-4 pt-6 md:px-8">
        <p
          data-reveal-group
          className="wm flex select-none justify-center whitespace-nowrap font-display text-[16vw] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-white md:text-[14vw] xl:text-[180px]"
        >
          {"Pellworth".split("").map((ch, i) => (
            <span key={i} className="wm-l" style={{ "--i": i } as React.CSSProperties}>
              <span>{ch}</span>
            </span>
          ))}
        </p>
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-4 border-t border-white/10 px-5 py-6 font-mono text-xs uppercase tracking-[0.12em] text-white/40 md:px-8">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className="flex flex-wrap gap-6">
          <Link href="/privacy" className="transition-colors hover:text-orange">Privacy</Link>
          <Link href="/terms" className="transition-colors hover:text-orange">Terms</Link>
          <span>
            Founded by{" "}
            <a href={site.founderUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 transition-colors hover:text-orange">
              {site.founderHandle}
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
