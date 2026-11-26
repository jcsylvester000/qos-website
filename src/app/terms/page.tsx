/** /terms: text lives in src/content/legal.ts (draft until counsel review). */
import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { termsOfUse } from "@/content/legal";

export const metadata: Metadata = {
  title: termsOfUse.title,
  description: termsOfUse.description,
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage doc={termsOfUse} />;
}
