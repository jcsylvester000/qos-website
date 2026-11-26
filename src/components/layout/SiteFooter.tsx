/** Global footer: brand block, link columns, markets, legal. */
import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { industries, services, hrefFor } from "@/content/solutions";
import { site } from "@/content/site";

const company = [
  { label: "How We Work", href: "/how-we-work" },
  { label: "About QOS", href: "/about" },
  { label: "Insights", href: "/articles" },
  { label: "Contact", href: "/contact" },
];
const legal = [
  { label: "Privacy Notice", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];

function Col({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-3 font-display text-base">{title}</h2>
      <ul className="space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-9 items-center text-sm text-on-deep/85 hover:text-on-deep hover:underline">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-footer text-on-deep">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Image src="/qos-logo-on-dark.webp" alt="QOS Management Inc." width={119} height={56} className="mb-4 h-12 w-auto" />
          <p className="max-w-xs text-sm text-on-deep/75">{site.description}</p>
        </div>
        <Col title="Services" links={services.map((s) => ({ label: s.name, href: hrefFor(s) }))} />
        <Col title="Industries" links={industries.map((s) => ({ label: s.name, href: hrefFor(s) }))} />
        <Col title="Company" links={company} />
        <Col title="Legal" links={legal} />
      </Container>
      <div className="border-t border-on-deep/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-on-deep/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName} All rights reserved.</p>
        </Container>
      </div>
    </footer>
  );
}
