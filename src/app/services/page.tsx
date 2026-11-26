/** /services hub: overview of the four capabilities. */
import type { Metadata } from "next";
import { Hub } from "@/components/sections/Hub";
import { services, industries } from "@/content/solutions";
import { hubs } from "@/content/pages";

export const metadata: Metadata = {
  title: "Software Development Services",
  description: "Mobile apps, SaaS products, business automation and AI integration, designed and built by QOS.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <Hub copy={hubs.services} items={services} other={industries} />;
}
