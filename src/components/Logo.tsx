import { site } from "@/config/site";

/**
 * The mark is the Urdu letter ت (te), the first letter of تعمیر (Taameer),
 * drawn as a building element: the bowl is a structural cradle, the dots are
 * calligraphic diamond nuqta. Bowl uses currentColor so it flips with the theme.
 */
export function LogoMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden focusable="false" className={className}>
      <g transform="translate(0 0.75)">
        <path d="M6 24H12V30H36V24H42V36H6Z" fill="currentColor" />
        <path d="M18.5 10.5L23 15L18.5 19.5L14 15Z" fill="#ff4f00" />
        <path d="M29.5 10.5L34 15L29.5 19.5L25 15Z" fill="#ff4f00" />
      </g>
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-ink ${className}`}>
      <LogoMark />
      <span className="text-lg font-bold tracking-tight">
        {site.shortName}
        <span className="ml-1 font-semibold text-graphite">AI</span>
      </span>
    </span>
  );
}
