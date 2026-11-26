/** sitemap.xml generated from the route list and solution records. */
import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { solutions, hrefFor } from "@/content/solutions";
import { articles } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const main = ["/", "/services", "/industries", "/how-we-work", "/about", "/articles", "/contact"];
  const legal = ["/privacy", "/terms"];
  const now = new Date();
  return [
    ...main.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, lastModified: now, priority: p === "/" ? 1 : 0.8 })),
    ...solutions.map((s) => ({ url: `${site.url}${hrefFor(s)}`, lastModified: now, priority: 0.9 })),
    ...articles.map((a) => ({ url: `${site.url}/articles/${a.slug}`, lastModified: new Date(a.date), priority: 0.7 })),
    ...legal.map((p) => ({ url: `${site.url}${p}`, lastModified: now, priority: 0.3 })),
  ];
}
