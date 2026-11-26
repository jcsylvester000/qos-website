/**
 * Site-wide facts used by layout, metadata, structured data and footer.
 * NEXT_PUBLIC_SITE_URL      production origin, e.g. https://www.qos.com.ph (no trailing slash)
 * NEXT_PUBLIC_ALLOW_INDEXING "true" only on the live production deployment
 * Values marked TBD must be confirmed by QOS before launch.
 */
export const site = {
  name: "QOS",
  legalName: "QOS Management Inc.",
  tagline: "Product and application development",
  description:
    "QOS designs and builds web, mobile, SaaS and AI software for healthcare, retail, education and delivery businesses in the Philippines and the US.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  markets: ["Philippines", "United States"],
  email: "TBD@qos.example", // TBD: public inquiry address
  phone: "TBD", // TBD: public phone, if any
  social: [] as { label: string; href: string }[], // TBD: LinkedIn, Facebook
} as const;
