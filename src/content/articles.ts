/**
 * Articles (Insights) for SEO and AI-answer visibility. Body is Markdown, rendered at build time.
 * Rules: every statistic links to its source; no client names; paraphrase sources, do not copy them.
 * To add an article: append an object below. It appears on /articles, in the sitemap and in llms.txt.
 */
import { photos, type Photo } from "./problems";

export interface Article {
  slug: string;
  title: string;
  /** Meta description, <= 155 characters. */
  description: string;
  /** ISO date. */
  date: string;
  readMinutes: number;
  category: "Discovery" | "AI" | "Delivery" | "Healthcare";
  keyword: string;
  photo: Photo;
  /** Service/industry slugs this article supports (internal links). */
  related: string[];
  body: string;
}

export const articles: Article[] = [
  {
    slug: "why-software-projects-fail-before-coding",
    title: "Why software projects fail before the first line of code",
    description: "Poor requirements sink more software projects than bad code. How a client discovery workflow prevents it, with a checklist you can use.",
    date: "2026-11-27",
    readMinutes: 6,
    category: "Discovery",
    keyword: "why software projects fail",
    photo: photos.workshop,
    related: ["saas-development", "business-automation"],
    body: `
When a software project goes wrong, the first suspect is usually the code. In practice, the damage is often done weeks earlier, in conversations nobody wrote down.

## The numbers behind failed projects

The Project Management Institute surveyed more than 2,000 practitioners and found that nearly half of unsuccessful projects missed their goals because of poor requirements management ([PMI, 2014](https://www.pmi.org/learning/thought-leadership/pulse/core-competency-project-program-success)). The Standish Group's long-running CHAOS research tells a similar story: in its 2009 summary, only about a third of projects were delivered on time, on budget and with the required features, while roughly a quarter were cancelled or never used ([Standish Group](https://www.classes.cs.uchicago.edu/archive/2014/fall/51210-1/required.reading/Standish.Group.Chaos.2009.pdf)).

Neither figure is about programming skill. Both point to the same gap: teams start building before everyone agrees on what "done" means.

## Three ways requirements go wrong

1. **The brief describes features, not the problem.** "We need an app with booking and payments" says nothing about why customers abandon bookings today.
2. **The real workflow is never seen.** Managers describe the official process. The people doing the work use spreadsheets, group chats and shortcuts that the new system must replace.
3. **"Done" is never defined.** Without acceptance criteria, every review becomes a debate, and scope quietly grows.

## What a client discovery workflow looks like

Discovery is not a long workshop that produces a document nobody reads. It is a short, structured sequence that ends in decisions:

- **Goals and measures.** What will be different in six months, and how will we measure it?
- **Users and their jobs.** Who uses the system, what are they trying to get done, and on which devices?
- **The real workflow.** We sit with the people doing the work and map every step, hand-off and workaround.
- **Data and integrations.** Which systems hold the data today, and which must stay?
- **Risks and rules.** Privacy, security and industry regulations, checked before design.
- **Scope with acceptance criteria.** A written list of features, each with a clear test for "done", in priority order.

> A feature without an acceptance criterion is a future argument.

## Why it pays for itself

Every requirement fixed during discovery is a change that does not have to be made after design, after development or after launch, when each change touches more work. Discovery also gives the client something useful even if the project stops there: a mapped process, a scoped plan and an honest estimate.

## A quick self-check before you hire a developer

- Can you describe the problem without naming a single feature?
- Has someone watched the current process, not just heard about it?
- Do you know how you will measure success?
- Is there a written definition of "done" for the first release?

If any answer is no, start with discovery. It is the cheapest phase of the project and the one that decides most of the outcome.

At QOS, every project starts this way. It is the first step of the [QOS Method](/how-we-work): Discover, Apply, Assure.
`,
  },
  {
    slug: "why-ai-pilots-fail",
    title: "Why most AI pilots never reach production, and how to beat the odds",
    description: "MIT found most enterprise generative-AI pilots show no measurable P&L impact. The causes, and a practical checklist for AI projects that last.",
    date: "2026-11-27",
    readMinutes: 6,
    category: "AI",
    keyword: "ai integration services",
    photo: photos.ai,
    related: ["ai-integration", "business-automation"],
    body: `
Almost every company has tried generative AI. Far fewer have it running inside daily work.

## What the research found

MIT's NANDA initiative studied enterprise AI adoption for its 2025 report *The GenAI Divide*. Its headline finding was that about 95% of generative-AI pilots produced no measurable impact on profit and loss ([Fortune](https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/)). The researchers did not blame the models. They pointed to how organisations try to fit AI into their work, and reported that projects built with specialised partners succeeded roughly twice as often as purely in-house efforts ([Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/95-percent-of-generative-ai-implementations-in-enterprise-have-no-measurable-impact-on-p-and-l-says-mit-flawed-integration-key-reason-why-ai-projects-underperform)).

Critics have argued that the headline figure simplifies a complex picture. Even so, the pattern it describes is familiar: impressive demos, then silence.

## Why pilots stall

- **No single job to do.** "Use AI for customer service" is a topic, not a task. Pilots without one measurable job drift.
- **It lives outside the workflow.** If staff must copy text into a separate tool, the pilot competes with habit, and habit wins.
- **Nobody trusts the output.** Without a way to check and correct answers, people stop relying on them after the first visible mistake.
- **Data rules are unclear.** Teams hesitate, or worse, paste sensitive data into public tools.

## A checklist for AI that lasts

1. **Pick one task with a number attached.** For example: minutes to process an incoming form, or tickets resolved without escalation.
2. **Map where the task happens today.** Put AI inside that step and that system, not in a new window.
3. **Decide what data AI may see.** Choose providers and settings that do not train on your data, and limit each feature to what it needs.
4. **Keep a person in the loop for important outputs.** Show confidence, make correction easy and record every override.
5. **Tell users when they are dealing with AI.** Transparency builds trust and is increasingly expected by regulators.
6. **Test on your own documents.** Accuracy on a vendor demo says little about accuracy on your forms.
7. **Measure after launch.** Compare the number from step 1 every month.

## Where AI usually pays off first

The same MIT research found the strongest returns in back-office work, such as processing documents and reducing outsourced admin, rather than in flashy front-office tools. That matches what we see: reading forms, extracting fields, summarising cases and drafting replies that a person approves are the jobs where AI earns its keep fastest.

## How QOS approaches AI integration

We treat AI as one step in a workflow, not a product on its own. Discovery picks the task and the measure, the build places AI inside your existing system with human review, and quality assurance tests accuracy on real data before launch. See [AI integration services](/services/ai-integration).
`,
  },
  {
    slug: "cost-of-failed-deliveries",
    title: "The hidden cost of failed deliveries, and what delivery apps must get right",
    description: "The last mile is the most expensive part of shipping. Why deliveries fail, what each failure costs, and the app features that prevent it.",
    date: "2026-11-27",
    readMinutes: 5,
    category: "Delivery",
    keyword: "delivery app development",
    photo: photos.delivery,
    related: ["delivery-logistics", "mobile-app-development"],
    body: `
Customers judge a delivery business on one moment: whether the order arrives when promised. Behind that moment is the most expensive leg of the journey.

## The last mile is where the money goes

Industry research compiled in 2026 puts the last mile at about 53% of total shipping cost, and estimates that around 5% of last-mile deliveries fail, at a cost of roughly US$17 each ([ClickPost](https://www.clickpost.ai/blog/last-mile-delivery-statistics)). Address problems are a major driver: one logistics provider reports that address errors cause up to 45% of failed deliveries, and that a meaningful share of customers will not order again after a failed or late delivery ([GoBolt](https://www.gobolt.com/blog/last-mile-delivery-problems/)).

Every failed attempt means a second trip, more rider time, more customer-service calls and, too often, a lost customer.

## Why deliveries fail

- **Bad addresses.** Incomplete landmarks, wrong pins and free-text fields nobody checks.
- **No live status.** Customers are not home because nobody told them the rider was ten minutes away.
- **Dispatch by chat.** Orders assigned in group chats get missed, duplicated or sent to the wrong rider.
- **No proof.** When a parcel is disputed, there is no photo, signature or timestamp.

## What a delivery platform must get right

1. **Address checks at checkout.** Map pins, saved addresses and landmark fields, validated before the order is accepted.
2. **One live order status.** Customer, rider and dispatcher apps read the same status, updated in real time.
3. **Proactive notifications.** Messages at dispatch, when the rider is near, and on arrival.
4. **Smart assignment and routing.** Batch nearby drops and sequence stops to cut idle time.
5. **Proof of delivery.** Photo, signature or code, stored with a timestamp and location.
6. **Works on the road.** Rider apps must cope with weak signal and sync when coverage returns.

## Start with the route, not the features

Before designing screens, ride along with a rider and sit with dispatch for a shift. Every hand-off you see, from order to pick-up to doorstep, is a place where a delivery can fail. That map becomes the blueprint for the apps.

That is how QOS builds delivery platforms: discovery on the road, the mapped workflow applied to customer, rider and dispatcher apps, and load and field testing before launch. See [delivery app development](/industries/delivery-logistics).
`,
  },
  {
    slug: "healthcare-software-privacy-by-design",
    title: "Healthcare software in the Philippines and the US: privacy you must design in",
    description: "Health data breaches keep rising and digital health adoption is uneven. How to build clinic and patient software with privacy designed in from day one.",
    date: "2026-11-27",
    readMinutes: 6,
    category: "Healthcare",
    keyword: "healthcare software development company",
    photo: photos.healthcare,
    related: ["healthcare", "mobile-app-development"],
    body: `
Healthcare providers are under pressure to digitise. Patients want to book online, see results on their phones and message their care team. Regulators want accurate, timely records. Every new system, though, is also a new place where sensitive data can leak.

## The risk is real

In the United States, The HIPAA Journal's 2025 report found that at least 61.5 million people had health information exposed or impermissibly disclosed, with nearly a quarter of breaches involving compromised email accounts ([HC Innovation Group](https://www.hcinnovationgroup.com/cybersecurity/data-breaches/article/55357802/2025-healthcare-data-breach-report)).

In the Philippines, research on electronic health systems describes real progress, including hundreds of PhilHealth-certified EMR providers, alongside uneven adoption, weak governance and persistent interoperability gaps ([Acta Medica Philippina](https://actamedicaphilippina.upm.edu.ph/index.php/acta/article/view/12364)). A 2025 primary-care study notes that adoption in rural facilities remains limited ([JMIR Medical Informatics](https://medinform.jmir.org/2025/1/e63036)).

## Two sets of rules, one mindset

- **Philippines:** the Data Privacy Act of 2012 (RA 10173) treats health information as sensitive personal information. Personal data breaches that require notification must be reported to the National Privacy Commission and affected people within 72 hours of discovery (NPC Circular 16-03).
- **United States:** HIPAA applies to covered entities and their business associates. A software partner that handles protected health information works under a Business Associate Agreement.

The details differ, but both reward the same habit: decide what data you need, protect it everywhere, and be ready to show how.

## Privacy by design, in practice

1. **Map the clinical workflow first.** Front desk, nurse, doctor, billing: who needs which data, at which step.
2. **Collect the minimum.** Every field must have a purpose; drop the rest.
3. **Limit access by role.** A receptionist does not need a diagnosis; an auditor does not need to edit.
4. **Encrypt in transit and at rest.** Including backups and exports.
5. **Log every access.** Audit trails answer the question regulators and patients will ask.
6. **Secure email and accounts.** Multi-factor authentication and phishing-resistant sign-in, since compromised email is a leading breach source.
7. **Plan the breach response before launch.** Know who decides, who notifies and how fast.

## Usability is a safety feature

Software that adds clicks pushes staff toward workarounds: shared passwords, screenshots, data copied into chat. Designing around the real workflow is not only kinder to clinicians, it is more secure.

QOS builds patient portals, telehealth and clinic systems with this approach: discovery with the people who use the system, a privacy review before design, and security testing as part of every launch. See [healthcare software development](/industries/healthcare).

*This article is general information, not legal advice. Confirm your obligations with your Data Protection Officer or legal counsel.*
`,
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
