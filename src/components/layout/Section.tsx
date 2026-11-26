/**
 * Page section with a background tone. Sets --art-fill so line illustrations
 * blend into the section, and .tone-deep so buttons switch to white inside red bands.
 */
import { Container } from "./Container";

export type Tone = "light" | "alt" | "dark" | "brand";

const toneClass: Record<Tone, string> = {
  light: "bg-paper text-ink [--art-fill:var(--color-paper)]",
  alt: "bg-paper-2 text-ink [--art-fill:var(--color-paper-2)]",
  dark: "tone-deep bg-deep text-on-deep [--art-fill:var(--color-deep)]",
  brand: "tone-deep bg-brand text-on-brand [--art-fill:var(--color-brand)]",
};

export function Section({
  label,
  tone = "light",
  id,
  className = "",
  children,
}: {
  /** Accessible name for the section landmark. */
  label: string;
  tone?: Tone;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-label={label} className={`py-16 sm:py-24 ${toneClass[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
