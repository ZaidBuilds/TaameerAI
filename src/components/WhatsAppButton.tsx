import Link from "next/link";
import { whatsappDisplay, whatsappLink } from "@/config/site";

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" className="shrink-0">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.69-1.41 1.32-1.95 1.4-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.81 2.02.96.3.15.49.22.56.35.07.12.07.72-.17 1.41z" />
    </svg>
  );
}

type Variant = "outline" | "dark" | "compact";

const styles: Record<Variant, string> = {
  outline: "border border-ink bg-sheet text-ink hover:bg-ink hover:text-sheet",
  dark: "border border-sheet text-sheet hover:bg-sheet hover:text-ink",
  compact: "border border-ink px-4 text-sm text-ink hover:bg-ink hover:text-sheet",
};

/**
 * Direct WhatsApp CTA with optional formatted number.
 * Falls back cleanly to /whatsapp (or mailto) when site.whatsapp is not yet configured.
 */
export default function WhatsAppButton({
  message,
  label = "WhatsApp",
  variant = "outline",
  showNumber = true,
  className = "",
  tabIndex,
}: {
  message?: string;
  label?: string;
  variant?: Variant;
  showNumber?: boolean;
  className?: string;
  tabIndex?: number;
}) {
  const wa = whatsappLink(message);
  const num = whatsappDisplay();

  const content = (
    <>
      <WhatsAppIcon />
      <span>{label}</span>
      {showNumber && num && <span className="font-normal opacity-80">{num}</span>}
    </>
  );

  const base = `inline-flex min-h-12 items-center justify-center gap-2 px-5 font-semibold transition-colors active:translate-y-px ${styles[variant]} ${className}`;

  if (wa) {
    return (
      <a href={wa} target="_blank" rel="noopener noreferrer" tabIndex={tabIndex} className={base}>
        {content}
      </a>
    );
  }

  return (
    <Link href="/whatsapp" tabIndex={tabIndex} className={base}>
      {content}
    </Link>
  );
}
