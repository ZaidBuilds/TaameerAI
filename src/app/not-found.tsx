import Link from "next/link";
import Logo from "@/components/layout/Logo";
import { site } from "@/config/site";

export default function NotFound() {
  return (
    <main className="sheet-grid mx-auto flex min-h-[100dvh] max-w-[1400px] flex-col justify-between px-5 py-8 md:px-8">
      <Link href="/">
        <Logo />
      </Link>
      <div>
        <p className="display text-[clamp(5rem,18vw,14rem)] text-orange">404</p>
        <h1 className="display mt-4 text-[clamp(2rem,5vw,4rem)]">This page isn&apos;t built yet.</h1>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="inline-flex min-h-12 items-center border border-ink px-6 font-semibold hover:bg-ink hover:text-sheet">
            Back to home
          </Link>
          <a href={site.bookHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center bg-orange px-6 font-semibold text-[#0a0a0a]">
            {site.cta}
          </a>
        </div>
      </div>
      <p className="text-sm text-graphite">© {new Date().getFullYear()} {site.name}</p>
    </main>
  );
}
