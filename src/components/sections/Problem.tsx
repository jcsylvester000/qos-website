/** Problem-first sections: sourced stats, symptoms, root cause and the QOS Method answer. */
import { AlertTriangle, ArrowDown, Check } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Photo } from "@/components/Photo";
import { Spotlight } from "@/components/motion/Spotlight";
import { StatNumber } from "@/components/motion/StatNumber";
import { MethodBeam } from "@/components/motion/MethodBeam";
import { H2, Lede } from "@/components/ui";
import { sources, type Stat } from "@/content/sources";
import { method, type ProblemStory } from "@/content/problems";

/** One statistic card with its source link. */
export function StatCard({ stat, tone = "light" }: { stat: Stat; tone?: "light" | "dark" }) {
  const src = sources[stat.source];
  const dark = tone === "dark";
  return (
    <figure className={`spotlight reveal flex h-full flex-col rounded-[1.75rem] p-7 ${dark ? "bg-deep-2" : "bg-paper"}`}>
      <StatNumber stat={stat} className={`font-display text-5xl leading-none sm:text-6xl ${dark ? "text-on-deep" : "text-brand-text"}`} />
      <p className={`mt-4 flex-1 text-lg leading-snug ${dark ? "text-on-deep" : ""}`}>{stat.label}</p>
      <figcaption className={`mt-5 text-xs ${dark ? "text-on-deep/80" : "text-muted"}`}>
        Source:{" "}
        <a href={src.url} target="_blank" rel="noopener" className="underline underline-offset-2">
          {src.label}
        </a>
      </figcaption>
    </figure>
  );
}

/** Home: the cross-industry problem, as a bento of sourced numbers. */
export function ProblemBento({ stats, title, intro }: { stats: Stat[]; title: string; intro: string }) {
  return (
    <Section label="The problem" tone="alt">
      <div className="reveal max-w-3xl">
        <p className="mb-4 inline-flex items-center gap-2 font-semibold text-brand-text">
          <AlertTriangle aria-hidden className="size-5" /> The problem
        </p>
        <H2>{title}</H2>
        <Lede>{intro}</Lede>
      </div>
      <Spotlight className="mt-12 grid gap-5 md:grid-cols-2">
        {stats.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </Spotlight>
    </Section>
  );
}

/** Detail page: the problem in the buyer's words, symptoms, numbers and the root cause. */
export function ProblemSection({ story }: { story: ProblemStory }) {
  return (
    <Section label="The problem" id="content">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="reveal">
          <p className="mb-4 inline-flex items-center gap-2 font-semibold text-brand-text">
            <AlertTriangle aria-hidden className="size-5" /> The problem
          </p>
          <H2>Sound familiar?</H2>
          <Lede>{story.pain}</Lede>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="Common symptoms">
            {story.symptoms.map((s) => (
              <li key={s} className="flex gap-3 rounded-2xl bg-paper-2 p-4 font-medium">
                <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-brand" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <Spotlight className="grid content-start gap-5 [--art-fill:var(--color-paper-2)]">
          {story.stats.map((s) => (
            <div key={s.label} className="rounded-[1.75rem] bg-paper-2">
              <StatCard stat={s} />
            </div>
          ))}
          <div className="reveal rounded-[1.75rem] border-2 border-dashed border-brand/40 p-6">
            <p className="font-display text-lg">Why it happens</p>
            <p className="mt-2 leading-relaxed text-muted">{story.rootCause}</p>
          </div>
        </Spotlight>
      </div>
    </Section>
  );
}

/** The QOS Method, generic (home, how we work) or tailored to one problem (detail pages). */
export function MethodSection({ story, title, intro }: { story?: ProblemStory; title: string; intro: string }) {
  return (
    <Section label="How we solve it" tone="dark">
      <div className="relative">
        <div className="reveal max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 font-semibold text-deep-accent">
            <ArrowDown aria-hidden className="size-5" /> How we solve it
          </p>
          <H2>{title}</H2>
          <p className="mt-4 max-w-[38rem] text-lg leading-relaxed text-on-deep/95">{intro}</p>
        </div>
        <div className="mt-10">
          <MethodBeam onRed />
        </div>
        <ol className="mt-4 grid gap-6 md:grid-cols-3">
          {method.map((m, i) => (
            <li key={m.key} className="reveal flex flex-col overflow-hidden rounded-[1.75rem] bg-deep-2">
              <Photo photo={m.photo} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[16/10]" rounded="rounded-none" />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold text-deep-accent">Step {i + 1}: {m.tagline}</p>
                <h3 className="mt-1 font-display text-3xl">{m.name}</h3>
                <p className="mt-3 leading-relaxed text-on-deep/95">{story ? story.method[m.key] : m.text}</p>
                <p className="mt-auto flex gap-2 pt-5 text-sm font-semibold">
                  <Check aria-hidden className="size-5 shrink-0" strokeWidth={3} /> {m.fixes.replace("Fixes: ", "Fixes ")}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
