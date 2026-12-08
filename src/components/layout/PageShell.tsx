import Link from "next/link";
import { site, whatsappDisplay, whatsappLink } from "@/config/site";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import { WhatsAppIcon } from "@/components/interactive/WhatsAppButton";
import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";
import PillButton from "@/components/ui/PillButton";

/** Shared frame for every inner page: nav, main, footer, floating WhatsApp pill. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  const wa = whatsappLink();
  const num = whatsappDisplay();
  return (
    <>
      <Nav />
      <main id="main" className="pt-[88px]">
        {children}
      </main>
      <Footer />
      <a
        href={wa ?? "/whatsapp"}
        {...(wa ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group fixed bottom-5 right-5 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 font-medium text-white shadow-[0_12px_30px_-10px_rgba(11,12,14,0.5)] transition-[transform,background-color] duration-300 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-orange"
      >
        <WhatsAppIcon size={18} />
        <span className="hidden sm:inline">{num ? `WhatsApp ${num}` : "WhatsApp us"}</span>
      </a>
    </>
  );
}

/** Page title block with a breadcrumb and a masked line reveal. */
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
  // Split the title into visual lines on sentence punctuation for the reveal.
  const lines = title.split("\n").filter(Boolean);
  const titleLines = lines.length > 1 ? lines : [title];
  return (
    <header className="px-3 md:px-5">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-panel px-6 pb-14 pt-16 text-white md:rounded-[36px] md:px-12 md:pb-20 md:pt-24">
        <div aria-hidden className="glow-orange pointer-events-none absolute -bottom-[280px] -right-[260px] -z-10 h-[720px] w-[720px] opacity-80" />
        <div className="mx-auto max-w-[1400px]">
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs uppercase tracking-[0.12em] text-white/40">
              <ol className="flex flex-wrap gap-2">
                <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
                {crumbs.map((c) => (
                  <li key={c.href} className="flex gap-2">
                    <span aria-hidden>/</span>
                    <Link href={c.href} className="transition-colors hover:text-white">{c.label}</Link>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <Eyebrow live className="text-white/70">{eyebrow}</Eyebrow>
          <h1 className="intro-lines display mt-6 max-w-[20ch] text-[clamp(2.5rem,6vw,5.5rem)]">
            <Lines lines={titleLines} delay={100} />
          </h1>
          {intro && (
            <p style={{ "--d": "300ms" } as React.CSSProperties} className="intro mt-8 max-w-[60ch] text-lg text-white/65 md:text-xl">
              {intro}
            </p>
          )}
        </div>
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
  return (
    <section className="px-3 py-20 md:px-5">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-surface px-6 py-14 md:rounded-[36px] md:px-12 md:py-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="display max-w-[20ch] text-[clamp(2rem,4.5vw,3.75rem)]">{line}</h2>
          <p data-reveal className="mt-6 max-w-[52ch] text-lg text-graphite">
            Free 30-minute call. A written audit after it. You keep the plan, even if you never hire us.
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <PillButton href={site.bookHref} tone="dark">
              {site.cta}
            </PillButton>
            <PillButton href={wa ?? "/whatsapp"} tone="ghost">
              WhatsApp us
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
