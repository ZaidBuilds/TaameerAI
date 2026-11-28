/**
 * Infinite CSS marquee. Children render twice; the track slides -50% and loops.
 * The copy is hidden from screen readers. Pauses on hover when `pauseOnHover`.
 */
export default function Marquee({
  children,
  duration = 40,
  reverse = false,
  pauseOnHover = false,
  fade = true,
  className = "",
}: {
  children: React.ReactNode;
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  fade?: boolean;
  className?: string;
}) {
  return (
    <div className={`marquee overflow-hidden ${fade ? "marquee-fade" : ""} ${className}`}>
      <div
        className="marquee-track"
        data-dir={reverse ? "right" : undefined}
        data-pause={pauseOnHover ? "" : undefined}
        style={{ "--dur": `${duration}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden inert>
          {children}
        </div>
      </div>
    </div>
  );
}
