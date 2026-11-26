/** /privacy: text lives in src/content/legal.ts (draft until counsel review). */
import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { privacyNotice } from "@/content/legal";

export const metadata: Metadata = {
  title: privacyNotice.title,
  description: privacyNotice.description,
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <LegalPage doc={privacyNotice} />;
}
