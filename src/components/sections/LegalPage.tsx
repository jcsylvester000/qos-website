/** Shared layout for the Privacy Notice and Terms of Use. */
import { Section } from "@/components/layout/Section";
import type { LegalDoc } from "@/content/legal";

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <Section label={doc.title}>
      <article className="max-w-[44rem]">
        <h1 className="font-display text-[2.4rem] leading-tight sm:text-5xl">{doc.title}</h1>
        <p className="mt-4 text-muted">Last updated: {doc.lastUpdated}</p>
        {!doc.reviewed && (
          <p role="note" className="mt-4 rounded-2xl bg-brand-tint p-4 text-sm font-semibold">
            Draft pending legal review.
          </p>
        )}
        <nav aria-label="On this page" className="mt-8 rounded-2xl bg-paper-2 p-6">
          <h2 className="font-display text-lg">On this page</h2>
          <ol className="mt-3 list-decimal space-y-1 pl-5">
            {doc.sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${slug(s.heading)}`} className="text-brand-text underline decoration-1 underline-offset-4 hover:decoration-2">{s.heading}</a>
              </li>
            ))}
          </ol>
        </nav>
        {doc.sections.map((s) => (
          <section key={s.heading} id={slug(s.heading)} className="mt-10 scroll-mt-24">
            <h2 className="font-display text-2xl">{s.heading}</h2>
            {s.paragraphs?.map((p) => <p key={p} className="mt-3 text-lg leading-relaxed">{p}</p>)}
            {s.list && (
              <ul className="mt-3 list-disc space-y-2 pl-6 text-lg leading-relaxed marker:text-brand">
                {s.list.map((l) => <li key={l}>{l}</li>)}
              </ul>
            )}
          </section>
        ))}
      </article>
    </Section>
  );
}
