/** Endless horizontal row. The second copy is hidden from assistive tech. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="whitespace-nowrap rounded-full bg-paper px-5 py-2.5 font-semibold">{t}</li>
      ))}
    </ul>
  );
  return (
    <div className="marquee">
      {row(false)}
      {row(true)}
    </div>
  );
}
