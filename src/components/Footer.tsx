import Link from "next/link";
import { site, whatsappLink, whatsappDisplay } from "@/config/site";
import { pillarsWithProducts } from "@/config/products";
import Logo from "./Logo";

const company = [
  { label: "All services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "For clinics", href: "/industries/clinics" },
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
    <footer className="border-t border-ink pb-20">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-5 text-sm font-semibold text-orange">{site.category}</p>
          <p className="mt-3 max-w-[34ch] text-graphite">{site.nameStory}</p>
        </div>

        <nav aria-label="Services" className="grid gap-8 sm:grid-cols-2 md:col-span-4">
          {groups.map((g) => (
            <div key={g.id}>
              <p className="text-sm font-semibold">{g.name}</p>
              <ul className="mt-4 space-y-2 text-graphite">
                {g.products.map((p) => (
                  <li key={p.id}>
                    <Link href={`/services/${p.slug}`} className="hover:text-ink">{p.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <nav aria-label="Company" className="md:col-span-2">
          <p className="text-sm font-semibold">Company</p>
          <ul className="mt-4 space-y-2 text-graphite">
            {company.map((c) => (
              <li key={c.label}>
                <Link href={c.href} className="hover:text-ink">{c.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="text-sm font-semibold">Contact</p>
          <ul className="mt-4 space-y-2 text-graphite">
            {wa && waText && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-ink">WhatsApp {waText}</a>
              </li>
            )}
            <li><a href={`mailto:${site.email}`} className="break-all hover:text-ink">{site.email}</a></li>
            <li><Link href={site.bookHref} className="hover:text-ink">{site.cta}</Link></li>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-4 border-t border-rule px-5 py-6 text-sm text-graphite md:px-8">
        <p>© {new Date().getFullYear()} {site.name}. {site.tagline} Meerut, India. Working worldwide.</p>
        <p className="flex flex-wrap gap-6">
          <Link href="/privacy" className="hover:text-ink">Privacy</Link>
          <Link href="/terms" className="hover:text-ink">Terms</Link>
          <span>
            Founded by{" "}
            <a href={site.founderUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
              {site.founderHandle}
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
