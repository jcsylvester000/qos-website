/** Hub page template for /services and /industries. */
import { Section } from "@/components/layout/Section";
import { H2, Lede } from "@/components/ui";
import { PageHero, SolutionTiles, SolutionList, CtaBand, ProcessSection, ProblemPhotoCards } from "./Shared";
import type { Solution } from "@/content/solutions";

interface HubCopy {
  eyebrow: string;
  title: string;
  intro: string;
  approachTitle: string;
  approach: string;
  otherTitle: string;
}

export function Hub({ copy, items, other, photoCards = false }: { copy: HubCopy; items: Solution[]; other: Solution[]; photoCards?: boolean }) {
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
      <Section label="All areas" id="content">
        {photoCards ? <ProblemPhotoCards items={items} /> : <SolutionTiles items={items} />}
      </Section>
      <Section label="Approach" tone="alt">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <H2>{copy.approachTitle}</H2>
          <p className="text-lg leading-relaxed text-muted">{copy.approach}</p>
        </div>
      </Section>
      <ProcessSection />
      <Section label="Cross-links">
        <H2>{copy.otherTitle}</H2>
        <Lede className="mb-8">Every project combines what we build with who it is for.</Lede>
        <SolutionList items={other} />
      </Section>
      <CtaBand />
    </>
  );
}
