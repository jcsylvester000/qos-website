/**
 * Page copy for Home, hubs, How We Work, About and Contact.
 * Edit words here; components only lay them out. TBD = waiting on QOS to confirm.
 */
import type { Faq, Item } from "./solutions";

export const home = {
  badge: "Product and application development",
  title: "Most software fails before the first line of code. We start there.",
  intro:
    "Unclear requirements, workflows nobody mapped and testing left until the end sink more projects than bad code. QOS builds web, mobile, SaaS and AI software for healthcare, retail, education and delivery with a discovery-first process, workflow-driven builds and quality assurance at every step.",
  problemTitle: "The real reasons software disappoints",
  problemIntro:
    "Across industries, the same pattern repeats: the wrong thing gets built, it does not fit how people work, or it breaks where it matters. These numbers come from independent research.",
  methodTitle: "Three causes. Three fixes. One method.",
  methodIntro:
    "The QOS Method attacks the causes, not the symptoms: a client discovery workflow before design, that workflow applied to everything we build, and quality assurance from the first sprint to long after launch.",
  industryProblemsTitle: "The problems we solve, by industry",
  industryProblemsIntro: "Each industry fails in its own way. Pick yours to see the problem, the numbers and how we fix it.",
  articlesTitle: "Insights",
  articlesIntro: "Practical guides on building software that works, from discovery to launch.",
  facts: ["Clients in the Philippines and the US", "HIPAA and Data Privacy Act aware", "You own the code and the data"],
  servicesTitle: "What we build",
  servicesIntro: "Four ways we turn ideas and manual work into software people keep using, each built with the same method.",
  industriesTitle: "Who we build for",
  industriesIntro: "We focus on industries where reliability and privacy matter, and where good software changes how the day runs.",
  whyTitle: "Built right, built safe, built to last",
  whyIntro:
    "Plenty of teams can write code. We plan the whole product with you, protect your users' data, and stay around after launch. That is what makes software last.",
  why: [
    { title: "Security and privacy by design", text: "Access control, encryption and privacy reviews are part of every project plan, not an extra." },
    { title: "Compliance-aware", text: "We build to HIPAA safeguards for US health projects and to the Philippine Data Privacy Act (RA 10173)." },
    { title: "Philippine team, US-ready hours", text: "A Philippine-based team with working hours that overlap your US day." },
    { title: "You own everything", text: "Code, designs, accounts and data belong to you from day one. No lock-in." },
  ] satisfies Item[],
  processTitle: "How a QOS project runs",
  modelsTitle: "Pick the way you want to work",
  workTitle: "Problems we solve",
  workIntro: "Three example projects that show the kind of work we take on. Client details are never shared.",
  techTitle: "Modern, proven technology",
  techIntro: "We pick stable, well-supported tools so your software is easy to maintain and hire for.",
  tech: ["Next.js", "React", "TypeScript", "Laravel", "PostgreSQL", "Flutter", "Cloud hosting", "AI models"],
  faqTopic: "working with QOS",
  faqs: [
    { q: "How much does a project cost?", a: "It depends on scope. After a short discovery we send a written estimate. You can choose a fixed-scope project or a monthly dedicated team." },
    { q: "How long until we see something?", a: "You see designs within the first weeks and working software at the end of every two-week sprint." },
    { q: "Who owns the code?", a: "You do. Code, designs, accounts and data are yours from day one, and we hand over everything at the end." },
    { q: "Can you work with our existing team or system?", a: "Yes. We can join your developers, take over an existing codebase after a review, or connect to systems you already use." },
    { q: "Do you work with clients outside the Philippines?", a: "Yes. We work with clients in the Philippines and the United States, with meeting hours that overlap the US business day." },
  ] satisfies Faq[],
  ctaTitle: "Tell us the problem. We'll map the fix.",
  ctaText: "Start with a discovery call. We'll reply within one business day with next steps.", // TBD: confirm response time
};

export const hubs = {
  services: {
    eyebrow: "Services",
    title: "Software that solves the problem, not just the brief",
    intro: "Mobile apps, SaaS products, automation and AI integration. Each starts with a discovery workflow, is built around how your people work, and is quality-assured at every step.",
    approachTitle: "One team from idea to support",
    approach:
      "Every service follows the same process: we start with what your users and your business need, prove it with a prototype, build in short sprints you can review, and stay to support what we launch. You get one accountable team instead of handing work between agencies.",
    otherTitle: "Industries we serve",
  },
  industries: {
    eyebrow: "Industries",
    title: "Every industry breaks in its own way",
    intro: "Healthcare leaks data, retail loses track of stock, schools buy tools nobody uses, and delivery margins vanish in the last mile. We start with the problem, then build the fix.",
    approachTitle: "Industry knowledge, built in",
    approach:
      "We bring what we've learned about each industry's workflows and regulations into every project — patient privacy in healthcare, stock and payments in retail, student data in education, and real-time operations in delivery. That means fewer surprises and software that fits how your team actually works.",
    otherTitle: "Services we offer",
  },
};

export const howWeWork = {
  eyebrow: "How we work",
  title: "The QOS Method: Discover, Apply, Assure",
  intro: "Most projects fail on requirements, fit or quality, not code. Our method fixes all three: a client discovery workflow, that workflow applied to what we build, and quality assurance at every step.",
  deliverablesTitle: "What you get at each step",
  deliverables: [
    { phase: "Discover", get: "Scope document, success measures, phased plan and estimate", give: "Goals, users, existing systems, decision-maker time" },
    { phase: "Design", get: "User flows, screen designs and a clickable prototype", give: "Feedback on the prototype; brand assets" },
    { phase: "Build", get: "Working software every two weeks, with a demo", give: "Sprint reviews and priority calls" },
    { phase: "Launch", get: "Test results, security checks, go-live plan and handover docs", give: "Final acceptance and launch approval" },
    { phase: "Support", get: "Monitoring, fixes, updates and an improvement roadmap", give: "Feedback from your users" },
  ],
  modelsTitle: "Three ways to work with us",
  qualityTitle: "Assure: quality is a step, not a phase at the end",
  quality: [
    { title: "Code review on every change", text: "No code reaches your users without a second developer checking it." },
    { title: "Automated testing", text: "Tests run on every change so new features don't break old ones." },
    { title: "Security checks", text: "Dependency scanning, access reviews and secure configuration before launch." },
    { title: "Privacy by design", text: "We collect only the data the product needs and document how it is protected." },
  ] satisfies Item[],
  commsTitle: "How we keep you in the loop",
  comms: [
    { title: "Demos every two weeks", text: "See and try working software at the end of every sprint." },
    { title: "One shared board", text: "Every task, its status and its owner, visible to you at any time." },
    { title: "US-hours overlap", text: "Regular meetings inside your business day, wherever you are." }, // TBD: confirm overlap window
  ] satisfies Item[],
  faqTopic: "our process",
  faqs: [
    { q: "What do you need from us to start?", a: "A short description of the idea or problem, who will use it, and someone who can make decisions. We handle the rest in discovery." },
    { q: "Can we change priorities mid-project?", a: "Yes. Priorities are reviewed every sprint. Changes to fixed-scope projects are agreed in writing before work starts." },
    { q: "How do you estimate?", a: "We break the work into features after discovery and estimate each one, so you can see where the time and money go." },
    { q: "What happens at the end?", a: "We hand over code, documentation and accounts, and you choose whether to continue with a support plan." },
  ] satisfies Faq[],
};

export const about = {
  eyebrow: "About",
  title: "About QOS Management Inc.",
  intro: "A product and application development company helping businesses in the Philippines and the United States build software they can rely on.",
  storyTitle: "Why we build",
  story: [
    "Too many businesses have been let down by software projects: apps left half-finished, systems no one can maintain, and data handled carelessly.",
    "QOS exists to do it properly. Every project follows the QOS Method: we Discover the real problem and workflow with the people who live it, Apply that workflow to what we build, and Assure quality at every step. Our work spans healthcare, retail, education and delivery — industries where getting it right matters.",
  ],
  valuesTitle: "What we stand for",
  values: [
    { title: "Ownership", text: "We treat your product like our own and finish what we start." },
    { title: "Security first", text: "Every decision considers the people whose data we hold." },
    { title: "Plain talk", text: "Clear estimates, honest trade-offs, no jargon." },
    { title: "Craft", text: "Clean code and careful design that others can build on." },
  ] satisfies Item[],
  numbersTitle: "QOS by the numbers",
  numbers: ["Years building software", "Projects delivered", "Team members", "Countries served"], // TBD: verified figures from QOS
  teamTitle: "The people behind the work",
  teamIntro: "Every project gets one accountable team. Photos and names will be added when QOS confirms them.", // TBD
  team: [
    { title: "Project leads", text: "Your single point of contact, keeping scope, budget and timeline honest." },
    { title: "Designers", text: "User research, flows and interfaces people understand the first time." },
    { title: "Engineers", text: "Web, mobile, cloud and AI developers who write code others can maintain." },
    { title: "Quality assurance", text: "Testers who check every feature before it reaches your users." },
  ] satisfies Item[],
  whereTitle: "Where we work",
  where: "Our team is based in the Philippines and works with clients across the Philippines and the United States, with meeting hours that overlap the US business day.",
  ctaTitle: "Want to work with us?",
};

export const contact = {
  title: "Let's talk about your project",
  intro: "Tell us what you want to build, your timeline and a rough budget range. We'll reply within one business day.", // TBD: confirm
  hours: "Monday to Friday, Philippine business hours, with US-hours meetings by appointment.", // TBD: confirm
  nextTitle: "What happens next",
  next: [
    { title: "We reply within one business day", text: "With a few questions and times for a call." },
    { title: "A short discovery call", text: "30–45 minutes to understand your goals, users and constraints." },
    { title: "A written proposal", text: "Scope, approach, timeline and estimate you can share with your team." },
  ] satisfies Item[],
};
