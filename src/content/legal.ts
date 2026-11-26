/**
 * Privacy Notice and Terms of Use text.
 * DRAFT for review by QOS's Data Protection Officer and a licensed Philippine lawyer before launch.
 * Basis checked 2026-11-27: RA 10173 (Data Privacy Act of 2012) and IRR; NPC Circular 16-03 (breach, 72 hours);
 * NPC Advisory 2021-01 (data subject rights). Set `reviewed: true` once counsel signs off.
 * This website has no forms, no cookies and no analytics. If any are added, update this notice first.
 */
import { site } from "./site";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface LegalDoc {
  title: string;
  description: string;
  reviewed: boolean;
  lastUpdated: string; // TBD: set on approval
  sections: LegalSection[];
}

export const privacyNotice: LegalDoc = {
  title: "Privacy Notice",
  description: "How QOS Management Inc. handles personal data on this website, under the Philippine Data Privacy Act of 2012 (RA 10173).",
  reviewed: false,
  lastUpdated: "TBD",
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        `${site.legalName} ("QOS", "we") operates this website. For personal data collected through this website, QOS is the personal information controller under the Data Privacy Act of 2012 (Republic Act No. 10173).`,
      ],
    },
    {
      heading: "What this website collects",
      paragraphs: [
        "This website is informational. It has no sign-up, no contact form, no advertising trackers and no analytics cookies.",
        "Like all websites, our hosting provider automatically records basic technical information when you visit:",
      ],
      list: [
        "your IP address and approximate location derived from it",
        "browser and device type",
        "the pages you request, and the date and time of each request",
      ],
    },
    {
      heading: "When you contact us",
      paragraphs: [
        "If you email or call us, we receive the details you choose to share, such as your name, email address, phone number, company and project information.",
        "Please do not send health records, government ID numbers or other sensitive personal information through email. If a project needs such data, we will agree a secure method with you first.",
      ],
    },
    {
      heading: "Why we use it and on what basis",
      list: [
        "To keep the website running, secure and protected from abuse — based on our legitimate interest in operating a safe website (RA 10173, Sec. 12(f)).",
        "To reply to your inquiry and prepare a proposal — based on steps you ask us to take before a contract (Sec. 12(b)), and our legitimate interest in responding.",
        "To meet legal obligations, such as tax and accounting records once you become a client (Sec. 12(c)).",
      ],
      paragraphs: ["We do not sell personal data, and we do not use it for automated decisions about you."],
    },
    {
      heading: "Who receives it",
      paragraphs: [
        "Our website hosting and email providers process data on our behalf as personal information processors, under agreements that require them to protect it. Their servers may be located outside the Philippines; QOS remains accountable for your data wherever it is processed.",
        "We share personal data with others only when the law requires it.",
      ],
    },
    {
      heading: "How long we keep it",
      list: [
        "Website technical logs: kept by our hosting provider for a short period for security and troubleshooting, then deleted.",
        "Inquiries that do not become projects: up to two years, then deleted, unless you ask us to delete them sooner.",
        "Client records: for the duration of the engagement and as long as Philippine law requires afterwards.",
      ],
    },
    {
      heading: "How we protect it",
      paragraphs: [
        "We use encrypted connections (HTTPS), access controls limited to staff who need the data, multi-factor authentication on our systems, and security reviews of our vendors. If a personal data breach occurs that the law requires us to report, we will notify the National Privacy Commission and affected people within 72 hours of becoming aware of it, as required by NPC Circular 16-03.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: ["Under the Data Privacy Act you have the right to:"],
      list: [
        "be informed about how your personal data is processed",
        "access the personal data we hold about you",
        "object to processing",
        "have inaccurate data corrected",
        "have data blocked or erased when processing is no longer lawful or necessary",
        "receive your data in a portable electronic format",
        "claim damages for inaccurate, false or unlawfully obtained data",
        "file a complaint with the National Privacy Commission (privacy.gov.ph)",
      ],
    },
    {
      heading: "Contact our Data Protection Officer",
      paragraphs: [
        "To exercise your rights or ask about this notice, contact our Data Protection Officer at TBD@qos.example (TBD: confirm the DPO address). We reply to requests without undue delay.",
      ],
    },
    {
      heading: "Changes to this notice",
      paragraphs: ["We will update this notice if the website starts collecting new data, for example through a contact form. The date at the top shows the latest version."],
    },
  ],
};

export const termsOfUse: LegalDoc = {
  title: "Terms of Use",
  description: "The terms that apply when you use the QOS Management Inc. website.",
  reviewed: false,
  lastUpdated: "TBD",
  sections: [
    {
      heading: "About these terms",
      paragraphs: [
        `These terms apply to your use of this website, operated by ${site.legalName}. By using the website you agree to them. If you do not agree, please do not use the website.`,
      ],
    },
    {
      heading: "Information only",
      paragraphs: [
        "The content on this website describes our services in general terms. It is not an offer, a quotation or professional advice. Any project is governed by a separate written agreement between you and QOS.",
        "Example projects describe typical engagements and do not identify any client.",
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        "The QOS name, logo, text, illustrations and design of this website belong to QOS or its licensors. You may view and share links to the website, but you may not copy, modify or reuse its content or branding without our written permission.",
      ],
    },
    {
      heading: "Acceptable use",
      paragraphs: ["Do not use the website in a way that is unlawful, that attempts to gain unauthorised access to our systems, or that disrupts the website for others."],
    },
    {
      heading: "Links to other websites",
      paragraphs: ["Links to other websites are provided for convenience. We are not responsible for their content or privacy practices."],
    },
    {
      heading: "No warranty and limitation of liability",
      paragraphs: [
        "We work to keep the website accurate and available, but we provide it as is and do not guarantee that it is complete, current or free of errors. To the extent permitted by law, QOS is not liable for any loss arising from your use of, or reliance on, this website.",
      ],
    },
    {
      heading: "Privacy",
      paragraphs: ["Our Privacy Notice explains how we handle personal data collected through this website."],
    },
    {
      heading: "Governing law",
      paragraphs: ["These terms are governed by the laws of the Republic of the Philippines. Courts of competent jurisdiction in the Philippines will decide any dispute, unless the law requires otherwise. (TBD: counsel to confirm venue.)"],
    },
    {
      heading: "Changes and contact",
      paragraphs: [`We may update these terms from time to time. Questions? Email ${site.email}.`],
    },
  ],
};
