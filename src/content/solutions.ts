/**
 * The eight focus areas, split into Services (what QOS builds) and Industries (who QOS builds for).
 * One record drives one detail page, its cards, menus and metadata.
 * Phase 2 copy: see 6 - Final Documentation/QOS - Website/2026-11-26/marketing-messaging-framework.md.
 * Rule: no client names. Example projects describe typical engagements.
 */

export type SolutionGroup = "services" | "industries";

export interface Item {
  title: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Solution {
  slug: string;
  group: SolutionGroup;
  /** Nav and card label. */
  name: string;
  /** H1 on the detail page; carries the primary keyword. */
  title: string;
  /** One-line summary for cards, menus and meta description (<= 155 chars). */
  summary: string;
  /** Hero paragraph on the detail page. */
  intro: string;
  /** Primary SEO keyword cluster for this page. */
  keyword: string;
  outcomes: Item[];
  builds: Item[];
  /** Example project: before, what QOS built, after. Not a named client. */
  example: { context: string; built: string; result: string };
  trust: Item[];
  faqs: Faq[];
  /** Short glyph used by the icon placeholder until Phase 3 icons. */
  glyph: string;
}

export const solutions: Solution[] = [
  {
    slug: "mobile-app-development",
    group: "services",
    name: "Mobile Apps",
    title: "Mobile app development",
    summary: "iOS and Android apps built from one codebase, from first prototype to app-store launch and every update after.",
    intro:
      "Your customers and your team live on their phones. We design and build mobile apps that are fast, easy to use and ready for the App Store and Google Play — then we keep them running.",
    keyword: "mobile app development company philippines",
    outcomes: [
      { title: "One app, both platforms", text: "A single cross-platform codebase for iOS and Android keeps cost and timelines down without cutting quality." },
      { title: "Launched, not just built", text: "We handle store listings, review guidelines and release, so your app actually reaches users." },
      { title: "Fast on real phones", text: "Tested on mid-range devices and slow connections, not just the newest flagship." },
    ],
    builds: [
      { title: "Customer apps", text: "Ordering, booking, accounts and payments in an app your customers keep." },
      { title: "Staff and field apps", text: "Checklists, photos, signatures and updates from the field, even offline." },
      { title: "Booking and ordering", text: "Real-time availability, reminders and confirmations." },
      { title: "Loyalty and rewards", text: "Points, vouchers and member perks that bring customers back." },
      { title: "Notifications and messaging", text: "Push, in-app and SMS messages sent at the right moment." },
      { title: "App-store publishing", text: "Listings, screenshots, review compliance and release management." },
    ],
    example: {
      context: "A service business took bookings by phone and chat, and lost track of who was coming when.",
      built: "A customer booking app with live availability and reminders, plus a staff app for the day's schedule.",
      result: "Bookings move into one system, customers get confirmations automatically, and staff see their day at a glance.",
    },
    trust: [
      { title: "Secure by default", text: "Encrypted storage on the device, secure login and no sensitive data left in logs." },
      { title: "Privacy built in", text: "Clear permission requests, privacy notices and consent flows that match app-store rules." },
    ],
    faqs: [
      { q: "Do you build native or cross-platform apps?", a: "Mostly cross-platform (Flutter), which gives you iOS and Android from one codebase. We recommend native only when a feature truly needs it." },
      { q: "Will you publish the app to the stores?", a: "Yes. We prepare the listings, handle review requirements and release the app under your own developer accounts." },
      { q: "Can the app work offline?", a: "Yes. We design offline-first when your users work in places with weak signal, and sync data when they reconnect." },
      { q: "What happens after launch?", a: "We offer support plans for fixes, OS updates and new features, so the app keeps working as phones and stores change." },
    ],
    glyph: "MA",
  },
  {
    slug: "saas-development",
    group: "services",
    name: "SaaS Products",
    title: "SaaS product development",
    summary: "Multi-tenant platforms with subscriptions, dashboards and the security your customers will ask about.",
    intro:
      "Turning software into a subscription business takes more than features. We build SaaS products with accounts, billing, roles and security designed in from the start, and help you ship in stages.",
    keyword: "saas development company",
    outcomes: [
      { title: "MVP to market in phases", text: "Launch the smallest product that sells, then grow it with real customer feedback." },
      { title: "Billing that just works", text: "Plans, trials, invoices and renewals handled by the platform, not by spreadsheets." },
      { title: "Ready for security reviews", text: "Access controls, audit logs and documentation your enterprise buyers will ask for." },
    ],
    builds: [
      { title: "Multi-tenant architecture", text: "Each customer's data separated and protected in one platform." },
      { title: "Subscriptions and billing", text: "Plans, trials, coupons and invoices through trusted payment providers." },
      { title: "Admin and customer dashboards", text: "Clear views for your team and for your customers." },
      { title: "Roles and permissions", text: "The right access for owners, admins and users." },
      { title: "Reports and exports", text: "Data your customers can download, share and act on." },
      { title: "APIs and integrations", text: "Connect your product to the tools your customers already use." },
    ],
    example: {
      context: "A team had a working internal tool that other companies wanted to pay for.",
      built: "A multi-tenant version with sign-up, subscription billing, roles and an admin console.",
      result: "The tool becomes a product: new customers sign up and pay on their own, and each one's data stays separate.",
    },
    trust: [
      { title: "Tenant isolation", text: "Strict data separation between customers, tested before launch." },
      { title: "Evidence for buyers", text: "Audit logs, access reviews and answers ready for vendor security questionnaires." },
    ],
    faqs: [
      { q: "Can you take over an existing product?", a: "Yes. We start with a code and architecture review, then agree a plan to stabilise and extend it." },
      { q: "Which payment providers do you use?", a: "Established providers such as Stripe or local gateways for Philippine payments. We never store card numbers ourselves." },
      { q: "How long does a SaaS MVP take?", a: "It depends on scope. After discovery we give you a phased plan with a timeline and estimate for each phase." },
      { q: "Will it scale as we grow?", a: "We design for growth from day one and scale the infrastructure as your customer count rises, so you don't pay for capacity you don't use yet." },
    ],
    glyph: "SP",
  },
  {
    slug: "business-automation",
    group: "services",
    name: "Automation",
    title: "Business process automation",
    summary: "Replace manual, repetitive work with workflows, integrations and internal tools your team will actually use.",
    intro:
      "If your team re-types data between systems, chases approvals by chat or builds the same report every week, that work can be automated. We map the process, then build the tools that remove the busywork.",
    keyword: "business process automation services",
    outcomes: [
      { title: "Hours back every week", text: "Repetitive tasks run on their own, so people focus on work that needs them." },
      { title: "Fewer errors", text: "Data entered once and checked automatically, not copied by hand." },
      { title: "Systems that talk", text: "Your apps share data instead of living in separate silos." },
    ],
    builds: [
      { title: "Workflows and approvals", text: "Requests, approvals and hand-offs with a clear status at every step." },
      { title: "System integrations", text: "Connect accounting, CRM, inventory and other tools you already use." },
      { title: "Document generation", text: "Quotes, contracts, certificates and reports created from your data." },
      { title: "Internal portals", text: "One place for staff to find, request and update what they need." },
      { title: "Scheduled jobs and alerts", text: "Reminders and alerts that fire before something is missed." },
      { title: "Automated reporting", text: "Dashboards and reports that update themselves." },
    ],
    example: {
      context: "An operations team compiled a weekly report by copying figures from three systems into a spreadsheet.",
      built: "Integrations that pull the data automatically and a dashboard that updates every morning.",
      result: "The weekly copy-and-paste disappears, and managers see current numbers whenever they need them.",
    },
    trust: [
      { title: "People stay in control", text: "Human approval on high-impact steps such as payments and data deletion." },
      { title: "Full activity logs", text: "Every automated action recorded, so you can see what happened and why." },
    ],
    faqs: [
      { q: "Where do we start?", a: "With a short discovery session to map one process end to end. We pick the change that saves the most time first." },
      { q: "Can you work with the software we already have?", a: "Usually, yes. Most modern tools have APIs. Where they don't, we look at exports, imports or a careful replacement." },
      { q: "Is automation the same as AI?", a: "No. Most automation is rules and integrations. We add AI only where it clearly helps, such as reading documents." },
      { q: "What if a process changes later?", a: "We build workflows so they can be adjusted, and document them so your team understands how they work." },
    ],
    glyph: "AU",
  },
  {
    slug: "ai-integration",
    group: "services",
    name: "AI Integration",
    title: "AI integration services",
    summary: "Put AI to work inside your product and operations, with human oversight and data protection built in.",
    intro:
      "AI is useful when it solves a real problem safely. We add AI features to new and existing systems — assistants, document reading, smart search — with clear rules for privacy, accuracy and human review.",
    keyword: "ai integration services",
    outcomes: [
      { title: "Practical, not a demo", text: "AI features tied to a real task and a measurable result." },
      { title: "Your data under control", text: "Clear rules on what data AI may see, where it goes and how long it stays." },
      { title: "Time saved", text: "Less reading, typing and searching for your team and your customers." },
    ],
    builds: [
      { title: "AI assistants and chat", text: "Answer questions from your own content, with a path to a human." },
      { title: "Document reading", text: "Pull data from forms, invoices and PDFs into your systems." },
      { title: "Smart search", text: "Find answers across your documents in plain language." },
      { title: "Summaries and drafts", text: "First drafts and summaries your team reviews and approves." },
      { title: "Decision support", text: "Suggestions that help people decide — people still make the call." },
      { title: "AI in existing systems", text: "Add AI to the software you already run, without starting over." },
    ],
    example: {
      context: "Staff spent hours reading incoming documents and re-typing key details into a system.",
      built: "An AI step that reads each document, fills in the fields and flags anything uncertain for a person to check.",
      result: "Routine documents are processed in moments, and staff time goes to the cases that need judgement.",
    },
    trust: [
      { title: "Users know it's AI", text: "People are told when they are talking to AI and can always reach a human." },
      { title: "Human override and logs", text: "Every AI feature has review, override and logging, so mistakes are caught and fixed." },
    ],
    faqs: [
      { q: "Is our data used to train AI models?", a: "We configure AI providers so your data is not used for training, and we limit what data each feature can see." },
      { q: "What if the AI gets something wrong?", a: "We design for it: confidence checks, human review on important steps, and an easy way to correct and report errors." },
      { q: "Which AI models do you use?", a: "We choose the model that fits the task, cost and privacy needs, and keep the design flexible so you can switch later." },
      { q: "Can AI be added to our current system?", a: "Usually, yes. We connect AI features to your existing software through its APIs or a small service alongside it." },
    ],
    glyph: "AI",
  },
  {
    slug: "healthcare",
    group: "industries",
    name: "Healthcare",
    title: "Healthcare software development",
    summary: "Patient portals, telehealth, scheduling and clinical tools built with HIPAA and Data Privacy Act safeguards.",
    intro:
      "Healthcare software has to be easy for patients, fast for clinicians and careful with every record. We build it with privacy and security planned from the first workshop, for providers in the Philippines and the United States.",
    keyword: "healthcare software development company",
    outcomes: [
      { title: "Better patient experience", text: "Booking, records and messages patients can manage from their phone." },
      { title: "Less admin for staff", text: "Scheduling, intake and follow-ups that run without extra paperwork." },
      { title: "Compliance planned in", text: "Privacy and security designed in from day one, not patched in before an audit." },
    ],
    builds: [
      { title: "Patient portals", text: "Appointments, results, forms and secure messages in one place." },
      { title: "Telehealth", text: "Video visits with scheduling, reminders and visit notes." },
      { title: "Appointment scheduling", text: "Online booking, waitlists and automatic reminders." },
      { title: "Clinic management", text: "Patient records, billing support and daily operations tools." },
      { title: "Health dashboards", text: "Clear views of operations and care data for managers." },
      { title: "Secure messaging", text: "Private conversations between patients and care teams." },
    ],
    example: {
      context: "A clinic managed appointments by phone and paper forms, and patients waited on hold to book.",
      built: "A patient portal for booking and intake forms, with reminders and a staff schedule view.",
      result: "Patients book and complete forms before they arrive, and front-desk staff spend less time on the phone.",
    },
    trust: [
      { title: "HIPAA-aware delivery", text: "For US projects we work under a Business Associate Agreement and follow HIPAA safeguards." },
      { title: "Philippine Data Privacy Act", text: "Health data handled under RA 10173 principles: consent, minimum data, security and breach readiness." },
    ],
    faqs: [
      { q: "Do you sign Business Associate Agreements?", a: "Yes. For US projects that involve protected health information, we work under a BAA before any data is shared." },
      { q: "Is the software HIPAA compliant?", a: "Compliance depends on the whole organisation, not just software. We build the technical safeguards HIPAA requires and document them for your compliance team." },
      { q: "Can you integrate with our existing systems?", a: "Yes, where those systems allow it. We assess the available APIs and data formats during discovery." },
      { q: "Where is patient data stored?", a: "With reputable cloud providers in regions agreed with you, encrypted in transit and at rest, with access limited by role." },
    ],
    glyph: "HC",
  },
  {
    slug: "retail",
    group: "industries",
    name: "Retail",
    title: "Retail and e-commerce software",
    summary: "Online stores, ordering, inventory and loyalty systems that connect your shop to your customers' phones.",
    intro:
      "Customers expect to browse, order and earn rewards from their phones, and your team needs to see stock and sales in one place. We build the systems that connect both sides of your business.",
    keyword: "retail software development",
    outcomes: [
      { title: "More repeat customers", text: "Loyalty, offers and easy re-ordering that bring people back." },
      { title: "One view of stock", text: "Inventory that matches across your store, website and app." },
      { title: "Faster checkout", text: "Fewer steps from cart to paid, online and in store." },
    ],
    builds: [
      { title: "E-commerce stores", text: "Fast, mobile-first online shops built to convert." },
      { title: "Ordering and reservations", text: "Order ahead, pick up, or reserve in a few taps." },
      { title: "Inventory and POS links", text: "Stock and sales synced across channels." },
      { title: "Loyalty and membership", text: "Points, tiers and member pricing in an app or online." },
      { title: "Promotions and vouchers", text: "Campaigns you can launch and measure without a developer." },
      { title: "Sales dashboards", text: "Daily numbers by store, product and channel." },
    ],
    example: {
      context: "A growing retailer sold in store and online, but stock counts never matched and promos were run by hand.",
      built: "An online store linked to the store's inventory, with a simple promotions tool and a sales dashboard.",
      result: "Stock stays in sync across channels and the team launches promotions themselves.",
    },
    trust: [
      { title: "Safe payments", text: "Payments run through certified gateways; we never store card numbers." },
      { title: "Customer data protected", text: "Privacy notices, consent for marketing and secure customer accounts." },
    ],
    faqs: [
      { q: "Can you connect to our POS?", a: "In most cases, yes. We check your POS provider's integration options during discovery." },
      { q: "Do you support local payment methods?", a: "Yes. We integrate payment gateways that support cards and popular local e-wallets." },
      { q: "Should we use a platform like Shopify or a custom build?", a: "It depends on your needs. We recommend a platform when it fits and custom software when it doesn't — and we'll tell you which." },
      { q: "Can our team update products and promos?", a: "Yes. We build admin tools so your staff can manage products, prices and campaigns themselves." },
    ],
    glyph: "RT",
  },
  {
    slug: "education",
    group: "industries",
    name: "Education",
    title: "Education technology development",
    summary: "Learning platforms, school systems and online courses that work for students, teachers and administrators.",
    intro:
      "Good education software makes learning easier and admin lighter. We build platforms for schools, training providers and companies that teach — accessible on any device and careful with student data.",
    keyword: "education app development",
    outcomes: [
      { title: "Learning on any device", text: "Courses and classes that work on phones, tablets and laptops." },
      { title: "Less paperwork", text: "Enrolment, grading and records handled in one system." },
      { title: "Clear progress", text: "Learners, parents and teachers see where things stand." },
    ],
    builds: [
      { title: "Learning platforms", text: "Courses, lessons, assignments and discussions." },
      { title: "Online assessments", text: "Quizzes and exams with automatic scoring and integrity checks." },
      { title: "School management", text: "Enrolment, schedules, grades and records." },
      { title: "Parent and student apps", text: "Announcements, grades and messages on mobile." },
      { title: "Certificates and records", text: "Verifiable certificates and complete learner histories." },
      { title: "Teacher analytics", text: "See who is falling behind early enough to help." },
    ],
    example: {
      context: "A training provider ran courses with shared folders, email and spreadsheets of scores.",
      built: "A learning platform with self-paced lessons, quizzes, progress tracking and certificates.",
      result: "Learners study at their own pace, scores are recorded automatically, and certificates are issued on completion.",
    },
    trust: [
      { title: "Student data privacy", text: "Minimum data, role-based access and consent for minors' information." },
      { title: "Accessible by design", text: "Built to WCAG 2.2 AA so more learners can use it." },
    ],
    faqs: [
      { q: "Do you build custom platforms or use an existing LMS?", a: "Both. We customise an existing LMS when it fits, and build custom when your teaching model needs it." },
      { q: "Can it handle exams securely?", a: "Yes. Randomised questions, time limits and server-side scoring help protect exam integrity." },
      { q: "Will it work on low-cost devices?", a: "Yes. We design for modest phones and slow connections, which matter for many learners." },
      { q: "How do you protect students' data?", a: "We collect only what's needed, restrict access by role, and follow the Data Privacy Act and the school's own policies." },
    ],
    glyph: "ED",
  },
  {
    slug: "delivery-logistics",
    group: "industries",
    name: "Delivery",
    title: "Delivery app development",
    summary: "Customer, rider and dispatcher apps with live tracking, routing and proof of delivery.",
    intro:
      "Delivery runs on three apps working as one: customers order and track, riders navigate and confirm, dispatchers see everything. We build all three, so orders move smoothly from checkout to doorstep.",
    keyword: "delivery app development",
    outcomes: [
      { title: "Real-time visibility", text: "Customers and dispatchers see where every order is." },
      { title: "More drops per rider", text: "Smarter assignment and routing reduce idle time and backtracking." },
      { title: "Fewer failed deliveries", text: "Accurate ETAs, notifications and proof of delivery." },
    ],
    builds: [
      { title: "Customer ordering apps", text: "Order, pay, track and rate in one app." },
      { title: "Rider apps", text: "Jobs, navigation, status updates and earnings." },
      { title: "Dispatcher dashboards", text: "Assign, monitor and re-route orders live." },
      { title: "Live tracking and ETAs", text: "Map-based tracking with notifications at each step." },
      { title: "Route planning", text: "Batch and sequence stops to save time and fuel." },
      { title: "Proof of delivery", text: "Photos, signatures and timestamps on every drop." },
    ],
    example: {
      context: "A local delivery business coordinated riders through group chats and phone calls.",
      built: "A customer app, a rider app and a dispatcher dashboard sharing live order status.",
      result: "Dispatchers assign jobs in a few clicks, riders follow clear routes, and customers track orders without calling.",
    },
    trust: [
      { title: "Location with consent", text: "Riders' location is tracked only while on duty, with clear consent." },
      { title: "Privacy for everyone", text: "Masked phone numbers and limited access to customer addresses." },
    ],
    faqs: [
      { q: "Do you build all three apps?", a: "Yes — customer, rider and dispatcher — designed to work together from the start." },
      { q: "Which maps do you use?", a: "We choose the mapping and routing services that fit your area, volume and budget." },
      { q: "Can it handle peak hours?", a: "We design and load-test for your expected peaks, and scale the system as volume grows." },
      { q: "Can we start small?", a: "Yes. Many clients start with one city or service and expand once the operation is running smoothly." },
    ],
    glyph: "DL",
  },
];

export const services = solutions.filter((s) => s.group === "services");
export const industries = solutions.filter((s) => s.group === "industries");

export function getSolution(group: SolutionGroup, slug: string): Solution | undefined {
  return solutions.find((s) => s.group === group && s.slug === slug);
}

/** Name for use mid-sentence: lowercases plain words, keeps acronyms (AI, SaaS). */
export function inSentence(s: Solution): string {
  return s.name
    .split(" ")
    .map((w) => (/[A-Z].*[A-Z]/.test(w) ? w : w.toLowerCase()))
    .join(" ");
}

export function hrefFor(s: Solution): string {
  return `/${s.group}/${s.slug}`;
}

/** Delivery process shown on Home, hubs, detail pages and How We Work. */
export const processSteps = [
  { name: "Discover", text: "We agree goals, users, scope and how success will be measured — in writing." },
  { name: "Design", text: "Flows, screens and a clickable prototype you can test before we build." },
  { name: "Build", text: "Two-week sprints, each ending with working software you can try." },
  { name: "Launch", text: "Testing, security checks, performance tuning and a planned go-live." },
  { name: "Support", text: "Monitoring, fixes and the next round of improvements." },
];

/** Ways to work with QOS. */
export const engagementModels = [
  {
    name: "Fixed-scope project",
    text: "A defined product or feature with an agreed scope, timeline and price.",
    bestFor: "Best for a new app or a clear set of features.",
  },
  {
    name: "Dedicated team",
    text: "Developers, QA and a project lead working as an extension of your team, month to month.",
    bestFor: "Best for an ongoing roadmap or a backlog you need cleared.",
  },
  {
    name: "Product partnership",
    text: "Long-term design, build, run and improve for a product you are growing.",
    bestFor: "Best for SaaS and platforms that evolve every month.",
  },
];
