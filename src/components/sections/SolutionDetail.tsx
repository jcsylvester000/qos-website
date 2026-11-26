/**
 * One template for all eight Service and Industry pages, told problem-first:
 * hero (the hook) → the problem (stats, symptoms, root cause) → how the QOS Method solves it →
 * outcomes → what we build → example → security → FAQ → related → call to action.
 */
import { Check, ShieldCheck } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { H2, Lede } from "@/components/ui";
import { PageHero, FaqSection, CtaBand, SolutionList, ExampleBlock } from "./Shared";
import { ProblemSection, MethodSection } from "./Problem";
import { solutions, inSentence, hrefFor, type Solution } from "@/content/solutions";
import { problems } from "@/content/problems";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, serviceSchema } from "@/content/schema";

export function SolutionDetail({ s }: { s: Solution }) {
  const related = solutions.filter((x) => x.group !== s.group);
  const isService = s.group === "services";
  const story = problems[s.slug];
  if (!story) throw new Error(`Missing problem story for ${s.slug}`);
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
      <PageHero eyebrow={s.title} eyebrowInH1 title={story.hook} intro={s.intro} photo={story.photo} />

      <ProblemSection story={story} />

      <MethodSection
        story={story}
        title={`How QOS fixes it`}
        intro={`Every ${inSentence(s)} project runs through the QOS Method: a discovery workflow first, that workflow applied to what we build, and quality assurance at every step.`}
      />

      <Section label="Outcomes">
        <H2 className="reveal">What changes for you</H2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {s.outcomes.map((o) => (
            <li key={o.title} className="reveal border-t-[6px] border-brand pt-5">
              <h3 className="font-display text-2xl leading-tight">{o.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{o.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="What we build" tone="alt">
        <H2 className="reveal">{s.title}: what we build</H2>
        <ul className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {s.builds.map((b) => (
            <li key={b.title} className="reveal flex gap-4">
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
          <div className="reveal">
            <H2>A typical {inSentence(s)} project</H2>
            <Lede>Example project. Client details are never shared, so this describes the kind of problem we solve and how.</Lede>
          </div>
          <ExampleBlock {...s.example} />
        </div>
      </Section>

      <Section label="Built responsibly" tone="alt">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <H2 className="reveal">Security and privacy, built in</H2>
          <ul className="grid gap-8 sm:grid-cols-2">
            {s.trust.map((t) => (
              <li key={t.title} className="reveal">
                <ShieldCheck aria-hidden className="size-8 text-brand-text" strokeWidth={2} />
                <h3 className="mt-3 font-display text-xl">{t.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FaqSection topic={inSentence(s)} faqs={s.faqs} tone="light" />

      <Section label="Related" tone="alt">
        <H2>{isService ? "Industries we build this for" : "Services for this industry"}</H2>
        <Lede className="mb-8">{isService ? "We apply this work where we know the users and the rules." : "The building blocks we use for this industry."}</Lede>
        <SolutionList items={related} />
      </Section>

      <CtaBand heading={`Let's fix your ${inSentence(s)} problem`} text="Book a discovery call. We will map the problem with you before anyone talks about features or price." />
    </>
  );
}
