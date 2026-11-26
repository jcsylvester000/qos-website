/** Sections reused across several pages. */
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { LineArt, type Scene } from "@/components/art/LineArt";
import { SolutionIcon } from "@/components/icons";
import { ButtonLink, H2, Lede } from "@/components/ui";
import { processSteps, hrefFor, type Solution, type Faq } from "@/content/solutions";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/content/schema";

/** Large illustrated tiles (services). */
export function SolutionTiles({ items }: { items: Solution[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {items.map((s) => (
        <li key={s.slug}>
          <Link
            href={hrefFor(s)}
            className="group grid h-full gap-6 rounded-[1.75rem] bg-paper-2 p-6 transition-colors [--art-fill:var(--color-paper-2)] hover:bg-brand-tint hover:[--art-fill:var(--color-brand-tint)] sm:grid-cols-[1fr_1.1fr] sm:p-8"
          >
            <div className="flex flex-col">
              <h3 className="font-display text-2xl">{s.name}</h3>
              <p className="mt-3 flex-1 text-muted">{s.summary}</p>
              <span className="mt-6 font-semibold text-brand-text underline decoration-2 underline-offset-4 group-hover:decoration-brand">
                See what we build
              </span>
            </div>
            <LineArt scene={s.slug as Scene} className="max-h-36 self-center sm:max-h-48" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Compact icon list (industries, related links). */
export function SolutionList({ items }: { items: Solution[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-2 md:grid-cols-2">
      {items.map((s) => (
        <li key={s.slug}>
          <Link href={hrefFor(s)} className="group flex gap-5 rounded-2xl p-4 transition-colors hover:bg-paper">
            <SolutionIcon slug={s.slug} />
            <span>
              <span className="block font-display text-xl group-hover:text-brand-text">{s.name}</span>
              <span className="mt-1 block text-muted">{s.summary}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ProcessSection({ tone = "dark", title = "How a QOS project runs" }: { tone?: "dark" | "alt" | "light"; title?: string }) {
  const onRed = tone === "dark";
  return (
    <Section label="Process" tone={tone}>
      <H2>{title}</H2>
      <ol className="relative mt-12 grid gap-8 md:grid-cols-5 md:gap-6">
        <span aria-hidden className={`absolute left-0 right-0 top-6 hidden h-1.5 rounded-full md:block ${onRed ? "bg-on-deep/35" : "bg-brand/25"}`} />
        {processSteps.map((p, i) => (
          <li key={p.name} className="relative">
            <span
              className={`relative inline-flex size-12 items-center justify-center rounded-full font-display text-lg ${onRed ? "bg-on-deep text-deep" : "bg-brand text-on-brand"}`}
            >
              {i + 1}
            </span>
            <h3 className="mt-4 font-display text-xl">{p.name}</h3>
            <p className={`mt-2 ${onRed ? "text-on-deep/90" : "text-muted"}`}>{p.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function FaqSection({ topic, faqs }: { topic: string; faqs: Faq[] }) {
  return (
    <Section label="FAQ" tone="alt">
      <JsonLd data={faqSchema(faqs)} />
      <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <H2>Questions about {topic}</H2>
          <Lede>
            Something else on your mind?{" "}
            <Link href="/contact" className="font-semibold text-brand-text underline decoration-2 underline-offset-4">Ask us directly.</Link>
          </Lede>
        </div>
        <div className="divide-y-2 divide-paper-2 rounded-[1.75rem] bg-paper">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-2">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus aria-hidden className="size-6 shrink-0 text-brand-text transition-transform group-open:rotate-45" strokeWidth={2.5} />
              </summary>
              <p className="pb-5 pr-10 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function CtaBand({
  heading = "Have a product in mind?",
  text = "Tell us what you want to build. We'll reply within one business day with next steps.",
}: {
  heading?: string;
  text?: string;
}) {
  return (
    <Section label="Final CTA" tone="brand">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-[2.25rem] leading-[1.05] sm:text-5xl">{heading}</h2>
          <p className="mt-4 max-w-xl text-lg">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-paper px-7 font-semibold text-brand-text hover:bg-brand-tint">
            Start a project
          </Link>
          <ButtonLink href="/how-we-work" variant="ghost-dark">See how we work</ButtonLink>
        </div>
      </div>
    </Section>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  art,
  facts,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  art?: Scene;
  facts?: string[];
}) {
  return (
    <Section label="Page hero" tone="dark">
      <div className={art ? "grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]" : "max-w-4xl"}>
        <div>
          <p className="mb-4 font-semibold text-deep-accent">{eyebrow}</p>
          <h1 className="font-display text-[2.6rem] leading-[1.02] tracking-[-0.015em] sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-on-deep/95">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink href="#content" variant="ghost-dark">Learn more</ButtonLink>
          </div>
          {facts && <HeroFacts facts={facts} />}
        </div>
        {art && <LineArt scene={art} tone="onRed" className="mx-auto max-w-md lg:max-w-none" />}
      </div>
    </Section>
  );
}

export function HeroFacts({ facts }: { facts: string[] }) {
  return (
    <ul className="mt-10 grid gap-3 sm:grid-cols-3">
      {facts.map((f) => (
        <li key={f} className="flex items-start gap-2 text-sm font-semibold">
          <Check aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={3} />
          {f}
        </li>
      ))}
    </ul>
  );
}

/** Example project as a three-step line: situation → built → result. */
export function ExampleBlock({ context, built, result }: { context: string; built: string; result: string }) {
  const rows = [
    ["The situation", context],
    ["What we built", built],
    ["The result", result],
  ] as const;
  return (
    <ol className="relative space-y-6 pl-8">
      <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-1 rounded-full bg-brand/25" />
      {rows.map(([k, v], i) => (
        <li key={k} className="relative">
          <span aria-hidden className={`absolute -left-8 top-1 size-[18px] rounded-full border-4 border-brand ${i === 2 ? "bg-brand" : "bg-paper"}`} />
          <p className="font-semibold">{k}</p>
          <p className="mt-1 leading-relaxed text-muted">{v}</p>
        </li>
      ))}
    </ol>
  );
}
