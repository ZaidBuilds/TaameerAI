/**
 * Masked line reveal for headlines. Each item is one visual line that
 * slides up from behind a mask, staggered. Pass strings or nodes.
 * `delay` (ms) offsets the whole group.
 */
export default function Lines({ lines, delay = 0 }: { lines: React.ReactNode[]; delay?: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="line" style={{ "--i": i, "--d": `${delay}ms` } as React.CSSProperties}>
          <span>{l}</span>
        </span>
      ))}
    </>
  );
}
