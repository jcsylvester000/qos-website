/**
 * Home page (/), told problem-first:
 * hero (the problem + promise) → sourced problem stats → the QOS Method (the fix) → problems by industry →
 * services → why QOS → engagement models → insights → FAQ → call to action.
 * Copy: src/content/pages.ts, problems.ts, articles.ts. One load animation (hero line) + scroll reveals.
 */
import { ClipboardCheck, Clock, KeyRound, ShieldCheck } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { LineArt } from "@/components/art/LineArt";
import { BackgroundPaths } from "@/components/motion/BackgroundPaths";
import { Marquee } from "@/components/motion/Marquee";
import { Spotlight } from "@/components/motion/Spotlight";
import { ButtonLink, H2, Lede } from "@/components/ui";
import { SolutionTiles, ProblemPhotoCards, FaqSection, CtaBand, HeroFacts } from "@/components/sections/Shared";
import { ProblemBento, MethodSection } from "@/components/sections/Problem";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { services, industries, engagementModels } from "@/content/solutions";
import { headlineStats } from "@/content/problems";
import { articles } from "@/content/articles";
import { home } from "@/content/pages";

const whyIcons = [ShieldCheck, ClipboardCheck, Clock, KeyRound];

export default function HomePage() {
  const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <>
      <Section label="Hero" tone="dark" className="relative overflow-hidden">
        <BackgroundPaths />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="mb-5 font-semibold text-deep-accent">{home.badge}</p>
            <h1 className="font-display text-[2.6rem] leading-[1.02] tracking-[-0.02em] sm:text-[3.6rem]">{home.title}</h1>
            <p className="mt-7 max-w-[36rem] text-lg leading-relaxed text-on-deep/95">{home.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact" shine>Start with discovery</ButtonLink>
              <ButtonLink href="/how-we-work" variant="ghost-dark">See the QOS Method</ButtonLink>
            </div>
            <HeroFacts facts={home.facts} />
          </div>
          <LineArt scene="hero" tone="onRed" draw className="mx-auto max-w-lg lg:max-w-none" />
        </div>
      </Section>

      <ProblemBento stats={headlineStats} title={home.problemTitle} intro={home.problemIntro} />

      <MethodSection title={home.methodTitle} intro={home.methodIntro} />

      <Section label="Problems by industry" tone="alt" id="content">
        <div className="reveal max-w-3xl">
          <H2>{home.industryProblemsTitle}</H2>
          <Lede>{home.industryProblemsIntro}</Lede>
        </div>
        <div className="mt-10">
          <ProblemPhotoCards items={industries} />
        </div>
      </Section>

      <Section label="Services">
        <div className="reveal">
          <H2>{home.servicesTitle}</H2>
          <Lede className="mb-10">{home.servicesIntro}</Lede>
        </div>
        <SolutionTiles items={services} />
      </Section>

      <Section label="Why QOS" tone="alt">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="reveal">
            <H2>{home.whyTitle}</H2>
            <Lede>{home.whyIntro}</Lede>
          </div>
          <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {home.why.map((t, i) => {
              const Icon = whyIcons[i] ?? ShieldCheck;
              return (
                <li key={t.title} className="reveal">
                  <Icon aria-hidden className="size-8 text-brand-text" strokeWidth={2} />
                  <h3 className="mt-3 font-display text-xl">{t.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-16">
          <p className="mb-4 font-semibold text-muted">{home.techIntro}</p>
          <Marquee items={home.tech} />
        </div>
      </Section>

      <Section label="Engagement models">
        <H2 className="reveal">{home.modelsTitle}</H2>
        <Spotlight className="mt-10 grid gap-5 md:grid-cols-3">
          {engagementModels.map((m) => (
            <div key={m.name} className="spotlight reveal flex flex-col rounded-[1.75rem] bg-paper-2 p-7">
              <h3 className="font-display text-2xl">{m.name}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{m.text}</p>
              <p className="mt-4 font-semibold text-brand-text">{m.bestFor}</p>
            </div>
          ))}
        </Spotlight>
      </Section>

      <Section label="Insights" tone="alt">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="reveal">
            <H2>{home.articlesTitle}</H2>
            <Lede>{home.articlesIntro}</Lede>
          </div>
          <ButtonLink href="/articles" variant="secondary">All articles</ButtonLink>
        </div>
        <Spotlight className="mt-10 grid gap-6 md:grid-cols-3">
          {latest.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </Spotlight>
      </Section>

      <FaqSection topic={home.faqTopic} faqs={home.faqs} tone="light" />
      <CtaBand heading={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
