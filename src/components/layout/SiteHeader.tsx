/**
 * Global header: logo, five top-level items, primary CTA.
 * Zero client JavaScript: desktop menus open on hover/focus (CSS), mobile menu is a <details>.
 */
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Container } from "./Container";
import { industries, services, hrefFor, type Solution } from "@/content/solutions";
import { ButtonLink } from "@/components/ui";

function MenuGroup({ label, href, items }: { label: string; href: string; items: Solution[] }) {
  return (
    <li className="group relative">
      <Link href={href} className="flex min-h-11 items-center gap-1 px-3 text-sm font-medium hover:text-brand-text">
        {label}
        <ChevronDown aria-hidden className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" strokeWidth={2.5} />
      </Link>
      <div className="invisible absolute left-0 top-full z-30 w-80 translate-y-1 rounded-(--radius-card) border border-line bg-paper p-3 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <ul>
          {items.map((s) => (
            <li key={s.slug}>
              <Link href={hrefFor(s)} className="block rounded-lg p-3 hover:bg-paper-2">
                <span className="block text-sm font-semibold">{s.name}</span>
                <span className="block text-xs text-muted">{s.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

const simpleLinks = [
  { label: "How We Work", href: "/how-we-work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/articles" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="QOS home" className="shrink-0">
          <Image src="/qos-logo.webp" alt="QOS Management Inc." width={102} height={48} priority className="h-10 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            <MenuGroup label="Services" href="/services" items={services} />
            <MenuGroup label="Industries" href="/industries" items={industries} />
            {simpleLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-11 items-center px-3 text-sm font-medium hover:text-brand-text">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="/contact">Start a project</ButtonLink>
        </div>

        <details className="group lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-full border border-ink/20 px-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Close</span>
          </summary>
          <nav aria-label="Mobile" className="absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-paper px-5 pb-8 pt-4 shadow-xl">
            {[{ label: "Services", items: services, href: "/services" }, { label: "Industries", items: industries, href: "/industries" }].map((g) => (
              <div key={g.label} className="mb-5">
                <Link href={g.href} className="font-display text-brand-text">{g.label}</Link>
                <ul className="mt-2 grid grid-cols-2 gap-2">
                  {g.items.map((s) => (
                    <li key={s.slug}>
                      <Link href={hrefFor(s)} className="flex min-h-11 items-center rounded-lg bg-paper-2 px-3 text-sm font-medium">{s.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <ul className="mb-6 border-t border-line pt-3">
              {simpleLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex min-h-11 items-center text-base font-medium">{l.label}</Link>
                </li>
              ))}
            </ul>
            <ButtonLink href="/contact">Start a project</ButtonLink>
          </nav>
        </details>
      </Container>
    </header>
  );
}
