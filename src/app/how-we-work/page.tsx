/** /how-we-work: delivery process, deliverables, engagement models, quality and communication. */
import type { Metadata } from "next";
import { CalendarClock, LayoutDashboard, MessagesSquare } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { LineArt } from "@/components/art/LineArt";
import { H2, Lede } from "@/components/ui";
import { PageHero, FaqSection, CtaBand } from "@/components/sections/Shared";
import { engagementModels } from "@/content/solutions";
import { howWeWork as c } from "@/content/pages";

export const metadata: Metadata = {
  title: "How We Work",
  description: "Our delivery process, engagement models and the quality and security practices behind every QOS project.",
  alternates: { canonical: "/how-we-work" },
};

const commsIcons = [CalendarClock, LayoutDashboard, MessagesSquare];

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} art="process" />
      <Section label="Deliverables" id="content">
        <H2>{c.deliverablesTitle}</H2>
        <div role="region" aria-label="Deliverables by phase" tabIndex={0} className="mt-10 overflow-x-auto rounded-[1.5rem] bg-paper-2">
          <table className="w-full min-w-[42rem] text-left">
            <thead>
              <tr className="font-display text-lg">
                <th scope="col" className="p-5">Phase</th>
                <th scope="col" className="p-5">You receive</th>
                <th scope="col" className="p-5">We need from you</th>
              </tr>
            </thead>
            <tbody>
              {c.deliverables.map((d, i) => (
                <tr key={d.phase} className="border-t-2 border-paper align-top">
                  <th scope="row" className="p-5 font-semibold">
                    <span className="mr-3 inline-flex size-8 items-center justify-center rounded-full bg-brand font-display text-sm text-on-brand">{i + 1}</span>
                    {d.phase}
                  </th>
                  <td className="p-5 leading-relaxed">{d.get}</td>
                  <td className="p-5 leading-relaxed text-muted">{d.give}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section label="Engagement models">
        <H2>{c.modelsTitle}</H2>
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
      <Section label="Quality and security" tone="alt">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <H2>{c.qualityTitle}</H2>
            <ul className="mt-8 space-y-6">
              {c.quality.map((q) => (
                <li key={q.title} className="border-l-[6px] border-brand pl-5">
                  <h3 className="text-lg font-semibold">{q.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{q.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <LineArt scene="pipeline" className="mx-auto max-w-md" />
        </div>
      </Section>
      <Section label="Communication">
        <H2>{c.commsTitle}</H2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {c.comms.map((t, i) => {
            const Icon = commsIcons[i] ?? CalendarClock;
            return (
              <li key={t.title}>
                <Icon aria-hidden className="size-8 text-brand-text" strokeWidth={2} />
                <h3 className="mt-3 font-display text-xl">{t.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
              </li>
            );
          })}
        </ul>
        <Lede className="mt-10">Every sprint ends with a demo you can click through yourself, not a slide deck.</Lede>
      </Section>
      <FaqSection topic={c.faqTopic} faqs={c.faqs} />
      <CtaBand />
    </>
  );
}
