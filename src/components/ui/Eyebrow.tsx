/** Mono section label with a // prefix. `live` adds a pulsing mark. */
export default function Eyebrow({
  children,
  live = false,
  className = "",
}: {
  children: React.ReactNode;
  live?: boolean;
  className?: string;
}) {
  return (
    <p className={`eyebrow inline-flex items-center gap-2.5 ${className}`}>
      {live && (
        <span aria-hidden className="relative flex h-1.5 w-1.5">
          <span className="ping absolute inset-0 rounded-full bg-orange opacity-70" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-orange" />
        </span>
      )}
      <span aria-hidden className="text-orange">
        {"//"}
      </span>
      {children}
    </p>
  );
}
