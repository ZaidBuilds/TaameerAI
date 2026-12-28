import { site } from "@/config/site";

/** Pellworth mark: a squared P with the accent block. */
export function LogoMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden focusable="false" className={className}>
      <rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 25V7h8.2c4.2 0 6.8 2.4 6.8 6.1 0 3.7-2.6 6.1-6.8 6.1H12.2V25H8zm4.2-9.2h3.6c1.8 0 2.9-1 2.9-2.7s-1.1-2.7-2.9-2.7h-3.6v5.4z" fill="currentColor" />
      <rect x="22" y="22" width="6" height="6" fill="#00FF88" />
    </svg>
  );
}

export default function Logo({ className = "text-ink" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-xl font-bold uppercase tracking-[0.04em]">{site.shortName}</span>
    </span>
  );
}
