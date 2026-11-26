/** Social image per services page. */
import { ogImage, ogSize } from "@/components/og";
import { getSolution, services } from "@/content/solutions";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "QOS services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSolution("services", (await params).slug);
  return ogImage(s?.title ?? "QOS", "QOS Management Inc.");
}
