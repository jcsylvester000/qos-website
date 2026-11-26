/** Centered page-width wrapper with responsive side padding (360 px mobile-first). */
export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-(--container-site) px-5 sm:px-8 ${className}`}>{children}</div>;
}
