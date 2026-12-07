import Link from "next/link";
import { site, whatsappLink, whatsappDisplay } from "@/config/site";
import { pillarsWithProducts } from "@/config/products";
import Logo from "@/components/layout/Logo";
import PillButton from "@/components/ui/PillButton";

const company = [
  { label: "All services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "For clinics", href: "/industries/clinics" },
  { label: "Leak Check", href: "/leak-check" },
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
    <footer className="px-3 pb-3 md:px-5 md:pb-5">
      <div className="overflow-hidden rounded-[28px] bg-panel text-white md:rounded-[36px]">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 pb-12 pt-16 md:grid-cols-12 md:px-12 md:pt-20">
        <div className="md:col-span-4">
          <Logo className="text-white" />
          <p className="mt-6 max-w-[18ch] text-3xl font-semibold leading-tight tracking-tight">
            Enough scrolling. Let&rsquo;s build what runs your business.
          </p>
          <PillButton href={site.bookHref} tone="light" className="mt-8">
            {site.cta}
          </PillButton>
        </div>

        <nav aria-label="Services" className="grid gap-8 sm:grid-cols-2 md:col-span-4">
          {groups.map((g) => (
            <div key={g.id}>
              <p className="eyebrow text-white/40">{g.name}</p>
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
          <p className="eyebrow text-white/40">Company</p>
          <ul className="mt-5 space-y-2.5 text-white/75">
            {company.map((c) => (
              <li key={c.label}>
                <Link href={c.href} className="transition-colors hover:text-orange">{c.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="eyebrow text-white/40">Contact</p>
          <ul className="mt-5 space-y-2.5 text-white/75">
            {wa && waText && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-orange">WhatsApp {waText}</a>
              </li>
            )}
            <li><a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-orange">{site.email}</a></li>
            <li><Link href={site.bookHref} className="transition-colors hover:text-orange">{site.cta}</Link></li>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-orange">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div aria-hidden className="mx-auto max-w-[1400px] px-4 pt-6 md:px-10">
        <p
          data-reveal-group
          className="wm flex select-none justify-center whitespace-nowrap text-[23vw] font-semibold leading-[0.86] tracking-[-0.06em] text-white md:text-[21vw] xl:text-[290px]"
        >
          {"Taameer".split("").map((ch, i) => (
            <span key={i} className="wm-l" style={{ "--i": i } as React.CSSProperties}>
              <span>{ch}</span>
            </span>
          ))}
        </p>
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-4 border-t border-white/10 px-6 py-6 font-mono text-xs uppercase tracking-[0.12em] text-white/40 md:px-12">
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
      </div>
    </footer>
  );
}
