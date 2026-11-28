/** Tiny mono label with an orange dot. `live` adds a pulsing ring. */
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
      <span aria-hidden className="relative flex h-1.5 w-1.5">
        {live && <span className="ping absolute inset-0 rounded-full bg-orange opacity-70" />}
        <span className="relative h-1.5 w-1.5 rounded-full bg-orange" />
      </span>
      {children}
    </p>
  );
}
