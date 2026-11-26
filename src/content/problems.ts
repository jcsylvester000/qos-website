/**
 * Problem-first marketing layer: for each service and industry, the problem (with sourced stats),
 * why it happens, and how the QOS Method (Discover → Apply → Assure) solves it.
 * Stats must reference src/content/sources.ts. No client names.
 */
import type { Stat } from "./sources";

export interface Photo {
  src: string;
  alt: string;
  credit: string;
  creditUrl: string;
}

export interface ProblemStory {
  /** Problem-led headline used in hero and cards. */
  hook: string;
  /** Short paragraph that names the pain in the buyer's words. */
  pain: string;
  /** Concrete symptoms the buyer will recognise. */
  symptoms: string[];
  stats: Stat[];
  /** The root cause, in one or two sentences. */
  rootCause: string;
  /** How each step of the QOS Method fixes it. */
  method: { discover: string; apply: string; assure: string };
  photo: Photo;
}

const u = (path: string) => `https://unsplash.com/photos/${path}`;

export const photos = {
  workshop: { src: "/images/discovery-workshop.jpg", alt: "A team mapping a workflow with sticky notes on a glass wall", credit: "Vitaly Gariev", creditUrl: u("UtIr_UaiDmg") },
  workflow: { src: "/images/workflow.jpg", alt: "A task checklist on a tablet beside coding monitors", credit: "Jakub Żerdzicki", creditUrl: u("v9iowyOH7QQ") },
  qa: { src: "/images/quality-assurance.jpg", alt: "Two developers reviewing code on monitors", credit: "Compagnons", creditUrl: u("Im_cQ6hQo10") },
  healthcare: { src: "/images/healthcare.jpg", alt: "Two doctors reviewing patient information on a tablet", credit: "Vitaly Gariev", creditUrl: u("2kopEHjST-g") },
  retail: { src: "/images/retail.jpg", alt: "A shop owner using a point-of-sale tablet at the counter", credit: "SumUp", creditUrl: u("IlHemAQpJ-U") },
  education: { src: "/images/education.jpg", alt: "Students gathered around a laptop in a classroom", credit: "Vitaly Gariev", creditUrl: u("EA0-iajPYFE") },
  delivery: { src: "/images/delivery.jpg", alt: "A courier handing a parcel to a customer who signs for it at the door", credit: "Vitaly Gariev", creditUrl: u("Kd27X69pYyo") },
  mobile: { src: "/images/mobile-app.jpg", alt: "A customer paying with a smartphone app", credit: "SumUp", creditUrl: u("6lvK6gHkhAA") },
  saas: { src: "/images/saas-dashboard.jpg", alt: "Analytics dashboard with charts on a laptop screen", credit: "Luke Chesser", creditUrl: u("JKUTrJ4vK00") },
  ai: { src: "/images/ai-documents.jpg", alt: "An office worker checking documents against a laptop", credit: "Vitaly Gariev", creditUrl: u("xQydhL4LmlA") },
} satisfies Record<string, Photo>;

/** Cross-industry problem stats for the home page. */
export const headlineStats: Stat[] = [
  { value: 47, suffix: "%", label: "of unsuccessful projects miss their goals because of poor requirements management.", source: "pmiRequirements" },
  { value: 95, suffix: "%", label: "of enterprise generative-AI pilots show no measurable impact on profit and loss.", source: "mitGenAI" },
  { value: 60, suffix: "%", label: "of retail inventory records are likely to be wrong at any point in time.", source: "inventoryEcr" },
  { value: 53, suffix: "%", label: "of total shipping cost is spent on the last mile of delivery.", source: "lastMile" },
];

export const problems: Record<string, ProblemStory> = {
  "mobile-app-development": {
    hook: "Most apps are deleted before they are ever useful.",
    pain: "You can launch an app in weeks. Getting people to keep it is the hard part. Apps built from a feature list, not from what users actually need to do, get opened once and forgotten.",
    symptoms: ["Downloads climb but daily users do not", "Users drop off during sign-up", "Bad reviews about crashes on older phones", "Every update breaks something else"],
    stats: [
      { value: 2.1, suffix: "%", label: "average Day-30 retention for Android apps; iOS averages 3.7%.", source: "appRetention" },
    ],
    rootCause: "The first session was never designed around one job the user came to do, and the app was tested on the team's phones instead of the customer's.",
    method: {
      discover: "We find the one job users open the app for, map the first session around it and set a retention target before design starts.",
      apply: "Screens follow that mapped journey. Sign-up asks for the minimum, and the core action is two taps from launch.",
      assure: "We test on low- and mid-range devices and weak networks, track crashes from day one, and release in stages.",
    },
    photo: photos.mobile,
  },
  "saas-development": {
    hook: "Great SaaS ideas stall on features nobody pays for.",
    pain: "SaaS products die quietly: a long build, a launch, then churn. The product does a lot, but not the few things customers would pay for every month — and enterprise deals stall on security questions the team cannot answer.",
    symptoms: ["Roadmap driven by the loudest customer", "Trials that never convert", "Deals stuck in security review", "One customer's data visible to another"],
    stats: [{ value: 47, suffix: "%", label: "of unsuccessful projects miss goals because of poor requirements management.", source: "pmiRequirements" }],
    rootCause: "Requirements were never tied to what customers will pay for, and security was left until a big customer asked.",
    method: {
      discover: "We define the paying customer, the problem worth a subscription and the smallest product that sells, with acceptance criteria for each feature.",
      apply: "Billing, roles, tenant isolation and audit logs are built in from the first sprint, so the platform is sellable, not just usable.",
      assure: "Tenant-isolation tests, access reviews and a security pack ready for buyer questionnaires before launch.",
    },
    photo: photos.saas,
  },
  "business-automation": {
    hook: "Your team is paid to think, not to copy and paste.",
    pain: "Approvals live in chat threads, data is typed twice into different systems, and the same report is rebuilt every week. It is slow, error-prone and it burns out good people.",
    symptoms: ["Spreadsheets as the system of record", "Approvals chased by message", "Numbers that never match between systems", "Reports that take a day to build"],
    stats: [{ value: 40, suffix: "%", label: "of workers spend at least a quarter of their work week on manual, repetitive tasks.", source: "manualWork" }],
    rootCause: "The process was never mapped end to end, so tools were bolted on around the mess instead of fixing it.",
    method: {
      discover: "We sit with the people doing the work and map the real process, including the workarounds, then measure how long it takes today.",
      apply: "We remove steps first, then automate what remains, connecting the systems you already use with human approval on high-impact steps.",
      assure: "Every automation is tested with real data, logged, and measured against the time it was meant to save.",
    },
    photo: photos.workflow,
  },
  "ai-integration": {
    hook: "AI pilots impress in demos and then disappear.",
    pain: "Most companies have tried AI. Few have it running in daily work. Pilots look clever, but they do not fit the workflow, nobody trusts the output, and they quietly stall.",
    symptoms: ["A chatbot nobody uses", "AI answers staff cannot verify", "Sensitive data pasted into public tools", "No clear result after months of testing"],
    stats: [{ value: 95, suffix: "%", label: "of enterprise generative-AI pilots show no measurable profit-and-loss impact.", source: "mitGenAI" }],
    rootCause: "MIT's researchers point to poor integration into how work actually gets done, not weak models; projects with specialised partners succeeded about twice as often as in-house builds.",
    method: {
      discover: "We choose one task with a measurable result, map where AI fits in the workflow and decide what data it may see.",
      apply: "AI is built into the existing system and process, with a person reviewing important outputs and a clear way to correct them.",
      assure: "We test accuracy on your real documents, log every AI action and track the time saved after launch.",
    },
    photo: photos.ai,
  },
  healthcare: {
    hook: "Clinics are going digital. Patient data is paying the price.",
    pain: "Healthcare teams are told to digitise, but many systems add clicks instead of removing them, do not talk to each other, and put patient privacy at risk.",
    symptoms: ["Double entry between paper and screen", "Systems that cannot share records", "Staff working around the software", "Privacy and breach worries"],
    stats: [
      { value: 61.5, suffix: "M+", label: "people in the US had health information exposed or impermissibly disclosed in 2025.", source: "hipaa2025" },
      { value: 24.9, suffix: "%", label: "of those breaches involved compromised email accounts.", source: "hipaa2025" },
    ],
    rootCause: "In the Philippines, studies report uneven adoption, weak governance and interoperability gaps in electronic health systems; worldwide, security is too often added after launch.",
    method: {
      discover: "We map the clinical and front-desk workflow with the people who use it, and run a privacy review (Data Privacy Act, HIPAA where it applies) before design.",
      apply: "Screens follow the clinic's real flow, records are shared only where the workflow needs them, and access is limited by role.",
      assure: "Security testing, audit logs, access reviews and a breach-response plan are part of the launch checklist, not an afterthought.",
    },
    photo: photos.healthcare,
  },
  retail: {
    hook: "Customers trust your stock count. It is probably wrong.",
    pain: "Shoppers check online before they visit. When the system says in stock and the shelf is empty, you lose the sale and the customer.",
    symptoms: ["Online stock that does not match the shelf", "Promotions run by hand", "Separate numbers for store, website and marketplace", "Loyal customers with no reason to come back"],
    stats: [
      { value: 60, suffix: "%", label: "of inventory records are likely to be wrong at any point in time.", source: "inventoryEcr" },
      { value: 36, prefix: "$", suffix: "B", label: "Philippine digital economy in 2025, growing 16% a year.", source: "phDigitalEconomy" },
    ],
    rootCause: "Stores, websites and marketplaces each keep their own records, updated by hand at different times.",
    method: {
      discover: "We follow a product from delivery to shelf to checkout and find every place the count changes.",
      apply: "One inventory record feeds the store, website and app, with promotions your team can run without a developer.",
      assure: "We reconcile counts in testing, load-test for sale days and monitor stock sync after launch.",
    },
    photo: photos.retail,
  },
  education: {
    hook: "Learning tools that students and teachers actually use.",
    pain: "Schools bought platforms that sit unused. Teachers keep grading on paper, students struggle on slow phones, and nobody sees who is falling behind until it is too late.",
    symptoms: ["Platforms that do not work on cheap phones", "Teachers doing double work", "Grades scattered across files", "No early warning for struggling students"],
    stats: [
      { value: 9, suffix: " in 10", label: "Filipino children cannot read and understand a simple text by age 10 (World Bank).", source: "worldBankLearning" },
      { value: 20, suffix: "%", label: "of Filipino households with schoolchildren were covered by remote learning in March 2021.", source: "remoteLearning" },
    ],
    rootCause: "Tools are chosen for features instead of being designed around how teachers teach and the devices students really have.",
    method: {
      discover: "We observe classes and admin work, and test what devices and connections students actually use.",
      apply: "Lessons, grading and records follow the school's routine, designed light enough for low-cost phones.",
      assure: "Accessibility checks (WCAG 2.2 AA), offline and low-bandwidth tests, and pilot classes before full rollout.",
    },
    photo: photos.education,
  },
  "delivery-logistics": {
    hook: "The last mile is where delivery margins disappear.",
    pain: "Riders are coordinated through group chats, customers call to ask where their order is, and failed deliveries quietly eat the profit on every route.",
    symptoms: ["Dispatch by group chat and phone calls", "Customers asking for status", "Repeat delivery attempts", "No proof when a parcel is disputed"],
    stats: [
      { value: 53, suffix: "%", label: "of total shipping cost is spent on the last mile.", source: "lastMile" },
      { value: 45, prefix: "Up to ", suffix: "%", label: "of delivery failures are driven by address errors.", source: "lastMileProblems" },
    ],
    rootCause: "Orders, riders and customers live in different tools, so nobody has one live picture of where each order is.",
    method: {
      discover: "We ride along, sit with dispatch and map every hand-off from order to doorstep.",
      apply: "Customer, rider and dispatcher apps share one live order status, with address checks at checkout and proof of delivery at the door.",
      assure: "We load-test for peak hours, simulate weak signal on the road and track failed-delivery rates after launch.",
    },
    photo: photos.delivery,
  },
};

/** The QOS Method: the answer to every problem above. */
export const method = [
  {
    key: "discover",
    name: "Discover",
    tagline: "A client discovery workflow",
    text: "Before any design or code, we map your goals, users, real workflow, data and risks with the people who do the work. You get a written scope with acceptance criteria for every feature.",
    fixes: "Fixes: unclear requirements, scope creep, building the wrong thing.",
    photo: photos.workshop,
  },
  {
    key: "apply",
    name: "Apply",
    tagline: "Your workflow, built into the system",
    text: "The mapped workflow becomes the blueprint. We build in two-week sprints, show working software at every demo, and change scope only through an agreed process.",
    fixes: "Fixes: software that fights how people work, pilots that never reach production.",
    photo: photos.workflow,
  },
  {
    key: "assure",
    name: "Assure",
    tagline: "Quality assurance at every step",
    text: "Test plans come from the acceptance criteria written in Discover. Code review, automated tests, security and privacy checks, user acceptance testing and monitoring after launch.",
    fixes: "Fixes: bugs found by customers, security gaps, launches that break.",
    photo: photos.qa,
  },
] as const;
