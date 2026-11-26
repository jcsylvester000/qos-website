/**
 * Home page (/). Goal: in 10 seconds a visitor knows what QOS builds, for whom,
 * and how to start. Primary CTA: "Start a project". Copy: src/content/pages.ts (home).
 * The hero line drawing is the page's single load animation.
 */
import { ClipboardCheck, Clock, KeyRound, ShieldCheck } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { LineArt, type Scene } from "@/components/art/LineArt";
import { ButtonLink, H2, Lede } from "@/components/ui";
import { SolutionTiles, SolutionList, ProcessSection, FaqSection, CtaBand, ExampleBlock, HeroFacts } from "@/components/sections/Shared";
import { services, industries, engagementModels, getSolution } from "@/content/solutions";
import { home } from "@/content/pages";

const whyIcons = [ShieldCheck, ClipboardCheck, Clock, KeyRound];

/** Three example projects pulled from industry pages (no client names). */
const featured = (["healthcare", "delivery-logistics", "education"] as const)
  .map((slug) => getSolution("industries", slug))
  .filter((s) => s !== undefined);

export default function HomePage() {
  return (
    <>
      <Section label="Hero" tone="dark">
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="mb-5 font-semibold text-deep-accent">{home.badge}</p>
            <h1 className="font-display text-[2.9rem] leading-[0.98] tracking-[-0.02em] sm:text-[4rem]">
              {home.title}
            </h1>
            <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-on-deep/95 sm:text-xl">{home.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/services" variant="ghost-dark">Explore services</ButtonLink>
            </div>
            <HeroFacts facts={home.facts} />
          </div>
          <LineArt scene="hero" tone="onRed" draw className="mx-auto max-w-lg lg:max-w-none" />
        </div>
      </Section>

      <Section label="Services" id="content">
        <H2>{home.servicesTitle}</H2>
        <Lede className="mb-10">{home.servicesIntro}</Lede>
        <SolutionTiles items={services} />
      </Section>

      <Section label="Industries" tone="alt">
        <H2>{home.industriesTitle}</H2>
        <Lede className="mb-8">{home.industriesIntro}</Lede>
        <SolutionList items={industries} />
      </Section>

      <Section label="Why QOS">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <H2>{home.whyTitle}</H2>
            <Lede>{home.whyIntro}</Lede>
          </div>
          <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {home.why.map((t, i) => {
              const Icon = whyIcons[i] ?? ShieldCheck;
              return (
                <li key={t.title}>
                  <Icon aria-hidden className="size-8 text-brand-text" strokeWidth={2} />
                  <h3 className="mt-3 font-display text-xl">{t.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <ProcessSection title={home.processTitle} />

      <Section label="Engagement models">
        <H2>{home.modelsTitle}</H2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {engagementModels.map((m) => (
            <li key={m.name} className="border-t-[6px] border-ink pt-5">
              <h3 className="font-display text-2xl">{m.name}</h3>
              <p className="mt-3 leading-relaxed text-muted">{m.text}</p>
              <p className="mt-4 font-semibold text-brand-text">{m.bestFor}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Example projects" tone="alt">
        <H2>{home.workTitle}</H2>
        <Lede className="mb-10">{home.workIntro}</Lede>
        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((s) => (
            <article key={s.slug} className="rounded-[1.75rem] bg-paper p-6 [--art-fill:var(--color-paper)]">
              <LineArt scene={s.slug as Scene} className="mb-4 max-h-40" />
              <h3 className="mb-5 font-display text-xl">{s.name}</h3>
              <ExampleBlock {...s.example} />
            </article>
          ))}
        </div>
      </Section>

      <Section label="Technology">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-end">
          <div>
            <H2>{home.techTitle}</H2>
            <Lede>{home.techIntro}</Lede>
          </div>
          <ul className="flex flex-wrap gap-3 lg:justify-end">
            {home.tech.map((t) => (
              <li key={t} className="rounded-full bg-paper-2 px-5 py-2.5 font-semibold">{t}</li>
            ))}
          </ul>
        </div>
      </Section>

      <FaqSection topic={home.faqTopic} faqs={home.faqs} />
      <CtaBand heading={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
