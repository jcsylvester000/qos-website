/**
 * /contact: how to reach QOS. Informational only: no form and no personal data collected.
 * A form with privacy consent is a Phase 4 decision.
 */
import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { LineArt } from "@/components/art/LineArt";
import { H2 } from "@/components/ui";
import { site } from "@/content/site";
import { contact as c } from "@/content/pages";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with QOS. Tell us what you want to build and we'll reply within one business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const options = [
    { label: "Email", value: site.email, href: `mailto:${site.email}`, Icon: Mail },
    { label: "Phone", value: site.phone, Icon: Phone },
    { label: "Hours", value: c.hours, Icon: Clock },
  ];
  return (
    <>
      <Section label="Contact hero" tone="dark">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="font-display text-[2.6rem] leading-[1.02] sm:text-6xl">{c.title}</h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed">{c.intro}</p>
          </div>
          <LineArt scene="mobile-app-development" tone="onRed" className="mx-auto hidden max-w-sm lg:block" />
        </div>
      </Section>
      <Section label="Contact options">
        <ul className="grid gap-10 md:grid-cols-3">
          {options.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <Icon aria-hidden className="size-8 text-brand-text" strokeWidth={2} />
              <h2 className="mt-3 font-display text-xl">{label}</h2>
              {href ? (
                <a href={href} className="mt-2 inline-block text-lg font-semibold text-brand-text underline decoration-2 underline-offset-4">{value}</a>
              ) : (
                <p className="mt-2 text-lg leading-relaxed text-muted">{value}</p>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-2xl rounded-[1.5rem] bg-paper-2 p-6 leading-relaxed">
          To help us reply with useful next steps, tell us what you want to build, who will use it, your timeline and a budget range.
        </p>
      </Section>
      <Section label="What happens next" tone="alt">
        <H2>{c.nextTitle}</H2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {c.next.map((t, i) => (
            <li key={t.title}>
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand font-display text-lg text-on-brand">{i + 1}</span>
              <h3 className="mt-4 font-display text-xl">{t.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
