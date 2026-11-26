/** schema.org builders (Organization, Service, FAQPage, BreadcrumbList) for search and AI answer engines. */
import { site } from "./site";
import { hrefFor, type Faq, type Solution } from "./solutions";

const orgId = `${site.url}/#organization`;

export function organizationSchema() {
  const contactKnown = !site.email.startsWith("TBD");
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/qos-logo.webp`,
    description: site.description,
    areaServed: [
      { "@type": "Country", name: "Philippines" },
      { "@type": "Country", name: "United States" },
    ],
    knowsAbout: ["Mobile app development", "SaaS development", "Business process automation", "AI integration", "Healthcare software", "Retail software", "Education technology", "Delivery apps"],
    ...(contactKnown ? { email: site.email } : {}),
    ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
  };
}

export function serviceSchema(s: Solution) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    serviceType: s.title,
    description: s.summary,
    url: `${site.url}${hrefFor(s)}`,
    provider: { "@id": orgId },
    areaServed: ["Philippines", "United States"],
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}
