/** Social image per article. */
import { ogImage, ogSize } from "@/components/og";
import { articles, getArticle } from "@/content/articles";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "QOS Insights article";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  return ogImage(a?.title ?? "QOS Insights", "QOS Insights");
}
