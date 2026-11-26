/** /industries hub: overview of the four focus industries. */
import type { Metadata } from "next";
import { Hub } from "@/components/sections/Hub";
import { services, industries } from "@/content/solutions";
import { hubs } from "@/content/pages";

export const metadata: Metadata = {
  title: "Industries We Build For",
  description: "Software for healthcare, retail, education and delivery businesses in the Philippines and the United States.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return <Hub copy={hubs.industries} items={industries} other={services} photoCards />;
}
