/**
 * /services/[slug] detail pages. Pre-rendered at build for every services record in src/content/solutions.ts.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionDetail } from "@/components/sections/SolutionDetail";
import { getSolution, services } from "@/content/solutions";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution("services", (await params).slug);
  return s ? { title: s.title, description: s.summary, alternates: { canonical: `/services/${s.slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const s = getSolution("services", (await params).slug);
  if (!s) notFound();
  return <SolutionDetail s={s} />;
}
