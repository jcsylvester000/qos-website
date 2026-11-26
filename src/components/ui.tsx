/** Shared buttons and headings using brand tokens. Server components only. */
import Link from "next/link";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  shine = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost-dark";
  /** Light sweep animation; use once per page on the main call to action. */
  shine?: boolean;
}) {
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-[0.95rem] font-semibold transition-colors";
  const styles = {
    primary: "bg-(--btn-bg) text-(--btn-fg) hover:brightness-90",
    secondary: "border-2 border-ink/15 text-ink hover:border-ink",
    "ghost-dark": "border-2 border-on-deep/40 text-on-deep hover:border-on-deep",
  }[variant];
  return (
    <Link href={href} className={`${base} ${styles} ${shine ? "btn-shine" : ""}`}>
      {children}
    </Link>
  );
}

/** Section heading. Archivo Black, tight leading, sentence case. */
export function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`font-display text-[2rem] leading-[1.08] tracking-[-0.01em] sm:text-[2.6rem] ${className}`}>{children}</h2>;
}

/** Short intro paragraph under a section heading (max ~70 characters per line). */
export function Lede({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`mt-4 max-w-[38rem] text-lg leading-relaxed text-muted ${className}`}>{children}</p>;
}
