/** Big statistic. Whole numbers count up when scrolled into view; decimals render as-is. */
import type { Stat } from "@/content/sources";

export function StatNumber({ stat, className = "" }: { stat: Stat; className?: string }) {
  const text = `${stat.prefix ?? ""}${stat.value}${stat.suffix ?? ""}`;
  const animate = Number.isInteger(stat.value);
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {stat.prefix}
        {animate ? <span className="count tabular-nums" style={{ "--to": stat.value } as React.CSSProperties} /> : stat.value}
        {stat.suffix}
      </span>
    </span>
  );
}
