"use client";
/**
 * Spotlight: tracks the pointer over any descendant with class "spotlight" and sets --mx/--my
 * so its glow follows the cursor. One listener per group (event delegation), passive, no re-renders.
 */
import { useRef } from "react";

export function Spotlight({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  function onMove(e: React.PointerEvent) {
    const card = (e.target as HTMLElement).closest<HTMLElement>(".spotlight");
    if (!card || !ref.current?.contains(card)) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <div ref={ref} onPointerMove={onMove} className={className}>
      {children}
    </div>
  );
}
