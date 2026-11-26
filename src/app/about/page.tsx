/** /about: who QOS is, story, values, numbers (TBD), team roles, markets. */
import type { Metadata } from "next";
import { Code2, LayoutDashboard, TestTube2, Users } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { H2, Lede } from "@/components/ui";
import { PageHero, CtaBand } from "@/components/sections/Shared";
import { about as c } from "@/content/pages";

export const metadata: Metadata = {
  title: "About QOS",
  description: "QOS Management Inc. is a product and application development company serving the Philippines and the United States.",
  alternates: { canonical: "/about" },
};

const teamIcons = [Users, LayoutDashboard, Code2, TestTube2];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} art="globe" />
      <Section label="Story" id="content">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <H2>{c.storyTitle}</H2>
          <div className="space-y-5 text-xl leading-relaxed">{c.story.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </Section>
      <Section label="Values" tone="alt">
        <H2>{c.valuesTitle}</H2>
        <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {c.values.map((v) => (
            <li key={v.title} className="border-t-[6px] border-brand pt-5">
              <h3 className="font-display text-2xl">{v.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section label="By the numbers" tone="dark">
        <H2>{c.numbersTitle}</H2>
        <ul className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
          {c.numbers.map((k) => (
            <li key={k}>
              <p className="font-display text-6xl text-deep-accent">00</p>
              <p className="mt-2 font-semibold">{k}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-on-deep/80">Figures will be added once QOS confirms them.</p>
      </Section>
      <Section label="Team">
        <H2>{c.teamTitle}</H2>
        <Lede className="mb-10">{c.teamIntro}</Lede>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {c.team.map((t, i) => {
            const Icon = teamIcons[i] ?? Users;
            return (
              <li key={t.title}>
                <Icon aria-hidden className="size-8 text-brand-text" strokeWidth={2} />
                <h3 className="mt-3 font-display text-xl">{t.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section label="Where we work" tone="alt">
        <div className="max-w-3xl">
          <H2>{c.whereTitle}</H2>
          <Lede>{c.where}</Lede>
        </div>
      </Section>
      <CtaBand heading={c.ctaTitle} />
    </>
  );
}
