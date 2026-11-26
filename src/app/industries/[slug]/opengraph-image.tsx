/** Social image per industries page. */
import { ogImage, ogSize } from "@/components/og";
import { getSolution, industries } from "@/content/solutions";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "QOS industries";

export function generateStaticParams() {
  return industries.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSolution("industries", (await params).slug);
  return ogImage(s?.title ?? "QOS", "QOS Management Inc.");
}
