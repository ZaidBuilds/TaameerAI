import Link from "next/link";
import { site, whatsappDisplay, whatsappLink } from "@/config/site";
import Nav from "./Nav";
import Footer from "./Footer";
import { WhatsAppIcon } from "./WhatsAppButton";

/** Shared frame for every inner page: nav, main, footer, WhatsApp button. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  const wa = whatsappLink();
  const num = whatsappDisplay();
  return (
    <>
      <Nav />
      <main id="main" className="pt-16">
        {children}
      </main>
      <Footer />
      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-5 right-5 z-30 inline-flex min-h-12 items-center gap-2 border border-ink bg-sheet px-4 font-semibold shadow-[4px_4px_0_0_var(--ink)] transition-transform hover:-translate-y-0.5"
        >
          <WhatsAppIcon size={18} />
          <span>{num ? `WhatsApp ${num}` : "WhatsApp us"}</span>
        </a>
      ) : (
        <Link
          href="/whatsapp"
          className="fixed bottom-5 right-5 z-30 inline-flex min-h-12 items-center gap-2 border border-ink bg-sheet px-4 font-semibold shadow-[4px_4px_0_0_var(--ink)] transition-transform hover:-translate-y-0.5"
        >
          <WhatsAppIcon size={18} />
          <span>WhatsApp us</span>
        </Link>
      )}
    </>
  );
}

/** Page title block with a small breadcrumb. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  crumbs = [],
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  crumbs?: { label: string; href: string }[];
}) {
  return (
    <header className="sheet-grid border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-graphite">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-ink">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex gap-2">
                  <span aria-hidden>/</span>
                  <Link href={c.href} className="hover:text-ink">{c.label}</Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className="text-sm font-semibold text-orange">{eyebrow}</p>
        <h1 className="display mt-4 max-w-[18ch] text-[clamp(2.5rem,6vw,5.5rem)]">{title}</h1>
        {intro && <p className="mt-8 max-w-[60ch] text-lg text-graphite md:text-xl">{intro}</p>}
      </div>
    </header>
  );
}

/** Closing call to action for inner pages. */
export function PageCta({
  line = "Not sure where to start? The audit tells you.",
  whatsappMessage,
}: {
  line?: string;
  whatsappMessage?: string;
}) {
  const wa = whatsappLink(whatsappMessage);
  const num = whatsappDisplay();
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
      <div className="border border-ink bg-ink p-8 text-sheet md:p-12">
        <h2 className="display max-w-[20ch] text-[clamp(2rem,4vw,3.5rem)]">{line}</h2>
        <p className="mt-6 max-w-[52ch] text-lg opacity-80">
          Free 30-minute call. A written audit after it. You keep the plan, even if you never hire us.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href={site.bookHref} className="inline-flex min-h-12 items-center bg-orange px-6 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5">
            {site.cta}
          </Link>
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 border border-sheet px-6 font-semibold hover:bg-sheet hover:text-ink">
              <WhatsAppIcon size={18} />
              <span>Message on WhatsApp{num ? ` (${num})` : ""}</span>
            </a>
          ) : (
            <a href={`mailto:${site.email}`} className="inline-flex min-h-12 items-center border border-sheet px-6 font-semibold hover:bg-sheet hover:text-ink">
              {site.email}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
