import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

type Tone = "dark" | "light" | "orange" | "ghost" | "ghost-dark";

const tones: Record<Tone, { btn: string; dot: string }> = {
  dark: { btn: "bg-orange text-[#0a0a0a] hover:bg-ink", dot: "bg-[#0a0a0a] text-orange" },
  light: { btn: "bg-ink text-[#0a0a0a] hover:bg-orange", dot: "bg-[#0a0a0a] text-ink" },
  orange: { btn: "bg-orange text-[#0a0a0a] hover:bg-ink", dot: "bg-[#0a0a0a] text-orange" },
  ghost: { btn: "border border-rule text-ink hover:border-orange", dot: "bg-surface text-ink group-hover:bg-orange group-hover:text-[#0a0a0a]" },
  "ghost-dark": { btn: "border border-white/20 text-white hover:border-orange", dot: "bg-white/10 text-white group-hover:bg-orange group-hover:text-[#0a0a0a]" },
};

/**
 * Sharp button with an arrow mark. Internal hrefs use next/link; http(s) links open in a new tab.
 */
export default function PillButton({
  href,
  children,
  tone = "dark",
  icon,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  icon?: React.ReactNode;
  className?: string;
}) {
  const t = tones[tone];
  const cls = `group inline-flex min-h-12 items-center gap-3 py-1.5 pl-5 pr-1.5 text-[0.9375rem] font-medium transition-[background-color,color,border-color,transform] duration-300 ease-[var(--ease-out)] active:scale-[0.98] ${t.btn} ${className}`;
  const inner = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      <span
        aria-hidden
        className={`flex h-9 w-9 items-center justify-center transition-[transform,background-color,color] duration-300 ease-[var(--ease-out)] ${icon ? "" : "group-hover:rotate-45"} ${t.dot}`}
      >
        {icon ?? <ArrowUpRight size={16} weight="bold" />}
      </span>
    </>
  );

  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
