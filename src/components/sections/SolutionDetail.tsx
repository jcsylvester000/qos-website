/** One template for all eight Service and Industry detail pages. */
import { Check, ShieldCheck } from "lucide-react";
import { Section } from "@/components/layout/Section";
import type { Scene } from "@/components/art/LineArt";
import { H2, Lede } from "@/components/ui";
import { PageHero, ProcessSection, FaqSection, CtaBand, SolutionList, ExampleBlock } from "./Shared";
import { solutions, inSentence, hrefFor, type Solution } from "@/content/solutions";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, serviceSchema } from "@/content/schema";

export function SolutionDetail({ s }: { s: Solution }) {
  const related = solutions.filter((x) => x.group !== s.group);
  const isService = s.group === "services";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(s),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: isService ? "Services" : "Industries", path: `/${s.group}` },
            { name: s.name, path: hrefFor(s) },
          ]),
        ]}
      />
      <PageHero eyebrow={isService ? "Service" : "Industry"} title={s.title} intro={s.intro} art={s.slug as Scene} />

      <Section label="Outcomes" id="content">
        <H2>What you get</H2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {s.outcomes.map((o) => (
            <li key={o.title} className="border-t-[6px] border-brand pt-5">
              <h3 className="font-display text-2xl leading-tight">{o.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{o.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="What we build" tone="alt">
        <H2>What we build</H2>
        <ul className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {s.builds.map((b) => (
            <li key={b.title} className="flex gap-4">
              <Check aria-hidden className="mt-1 size-6 shrink-0 text-brand-text" strokeWidth={3} />
              <div>
                <h3 className="text-lg font-semibold">{b.title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Example project">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <H2>A typical {inSentence(s)} project</H2>
            <Lede>Example project. Client details are never shared, so this describes the kind of problem we solve and how.</Lede>
          </div>
          <ExampleBlock {...s.example} />
        </div>
      </Section>

      <Section label="Built responsibly" tone="dark">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <H2>Security and privacy, built in</H2>
          <ul className="grid gap-8 sm:grid-cols-2">
            {s.trust.map((t) => (
              <li key={t.title}>
                <ShieldCheck aria-hidden className="size-8" strokeWidth={2} />
                <h3 className="mt-3 font-display text-xl">{t.title}</h3>
                <p className="mt-2 leading-relaxed text-on-deep/90">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ProcessSection tone="light" />
      <FaqSection topic={inSentence(s)} faqs={s.faqs} />

      <Section label="Related">
        <H2>{isService ? "Industries we build this for" : "Services for this industry"}</H2>
        <Lede className="mb-8">{isService ? "We apply this work where we know the users and the rules." : "The building blocks we use for this industry."}</Lede>
        <SolutionList items={related} />
      </Section>

      <CtaBand heading={`Let's talk about your ${inSentence(s)} project`} />
    </>
  );
}
