/** /articles/[slug]: one article. Markdown body rendered at build time; Article + Breadcrumb JSON-LD. */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { Section } from "@/components/layout/Section";
import { Photo } from "@/components/Photo";
import { CtaBand, SolutionList } from "@/components/sections/Shared";
import { ArticleCard, formatDate } from "@/components/sections/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { H2 } from "@/components/ui";
import { articles, getArticle } from "@/content/articles";
import { solutions } from "@/content/solutions";
import { breadcrumbSchema } from "@/content/schema";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/articles/${a.slug}` },
    openGraph: { type: "article", publishedTime: a.date, images: [{ url: a.photo.src, alt: a.photo.alt }] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  // Content is our own (src/content/articles.ts), so rendering its Markdown to HTML is safe.
  const html = await marked.parse(a.body, { async: true });
  const related = solutions.filter((s) => a.related.includes(s.slug));
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.description,
            datePublished: a.date,
            dateModified: a.date,
            image: `${site.url}${a.photo.src}`,
            author: { "@type": "Organization", name: site.legalName, url: site.url },
            publisher: { "@id": `${site.url}/#organization` },
            mainEntityOfPage: `${site.url}/articles/${a.slug}`,
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/articles" },
            { name: a.title, path: `/articles/${a.slug}` },
          ]),
        ]}
      />
      <Section label="Article" id="content">
        <article className="mx-auto max-w-[44rem]">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/articles" className="font-semibold text-brand-text underline underline-offset-4">Insights</Link> / {a.category}
          </nav>
          <h1 className="mt-6 font-display text-[2.3rem] leading-[1.08] sm:text-5xl">{a.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-muted">{a.description}</p>
          <p className="mt-5 text-sm text-muted">
            By {site.legalName}. <time dateTime={a.date}>{formatDate(a.date)}</time>, {a.readMinutes} min read
          </p>
          <Photo photo={a.photo} priority sizes="(min-width: 768px) 44rem, 100vw" className="mt-8 aspect-[16/9]" />
          <div className="article mt-10" dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      </Section>
      {related.length > 0 && (
        <Section label="Related services" tone="alt">
          <H2>Where QOS can help</H2>
          <div className="mt-8">
            <SolutionList items={related} />
          </div>
        </Section>
      )}
      <Section label="More articles">
        <H2>More insights</H2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {more.map((m) => (
            <ArticleCard key={m.slug} a={m} surface="paper-2" />
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
