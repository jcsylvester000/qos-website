/** /articles: Insights index. Newest first; the first article is featured. */
import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { PageHero, CtaBand } from "@/components/sections/Shared";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { Spotlight } from "@/components/motion/Spotlight";
import { articles } from "@/content/articles";

export const metadata: Metadata = {
  title: "Insights: Building Software That Works",
  description: "Guides on software discovery, AI integration, delivery apps and healthcare software from the QOS team.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  const [first, ...rest] = sorted;
  return (
    <>
      <PageHero eyebrow="Insights" title="Why software fails, and how to fix it" intro="Practical, research-backed guides for business owners and product leaders: discovery, AI, delivery, healthcare and more." />
      <Section label="Articles" tone="alt" id="content">
        <Spotlight className="grid gap-6 lg:grid-cols-3">
          {first && (
            <div className="lg:col-span-3">
              <ArticleCard a={first} large />
            </div>
          )}
          {rest.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </Spotlight>
      </Section>
      <CtaBand />
    </>
  );
}
