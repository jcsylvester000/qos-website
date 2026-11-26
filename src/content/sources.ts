/**
 * Research sources behind every statistic on the site (checked 2026-11-27).
 * Rule: a number may appear on the site only if it has a source here. Keep wording close to the source.
 */
export interface Source {
  label: string;
  url: string;
}

export const sources = {
  pmiRequirements: {
    label: "PMI, Pulse of the Profession: Requirements Management (2014)",
    url: "https://www.pmi.org/learning/thought-leadership/pulse/core-competency-project-program-success",
  },
  standish2009: {
    label: "The Standish Group, CHAOS Summary 2009",
    url: "https://www.classes.cs.uchicago.edu/archive/2014/fall/51210-1/required.reading/Standish.Group.Chaos.2009.pdf",
  },
  mitGenAI: {
    label: "MIT NANDA, The GenAI Divide: State of AI in Business 2025 (via Fortune)",
    url: "https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/",
  },
  mitVendors: {
    label: "MIT NANDA report coverage, Tom's Hardware (2025)",
    url: "https://www.tomshardware.com/tech-industry/artificial-intelligence/95-percent-of-generative-ai-implementations-in-enterprise-have-no-measurable-impact-on-p-and-l-says-mit-flawed-integration-key-reason-why-ai-projects-underperform",
  },
  hipaa2025: {
    label: "The HIPAA Journal 2025 Healthcare Data Breach Report (via HC Innovation Group, Feb 2026)",
    url: "https://www.hcinnovationgroup.com/cybersecurity/data-breaches/article/55357802/2025-healthcare-data-breach-report",
  },
  phEhr: {
    label: "Acta Medica Philippina, Promises and Realities of Electronic Health Information System in the Philippines",
    url: "https://actamedicaphilippina.upm.edu.ph/index.php/acta/article/view/12364",
  },
  phEhrPrimary: {
    label: "JMIR Medical Informatics (2025), Implementing EHRs in Philippine Primary Care",
    url: "https://medinform.jmir.org/2025/1/e63036",
  },
  inventoryEcr: {
    label: "ECR Retail Loss / Cardiff University, Inventory Record Accuracy study",
    url: "https://retail-today.com/?p=2992",
  },
  phDigitalEconomy: {
    label: "Google, Temasek & Bain, e-Conomy SEA 2025 (via Manila Bulletin)",
    url: "https://mb.com.ph/2025/11/25/philippine-digital-economy-surges-on-driving-16-growth-towards-36-billion-gmv-by-2025",
  },
  worldBankLearning: {
    label: "World Bank learning poverty estimates (via Inquirer, Sept 2023)",
    url: "https://newsinfo.inquirer.net/1835164/ph-learning-poverty-still-among-regions-worst",
  },
  remoteLearning: {
    label: "World Bank, Remote Learning During COVID-19 (via Inquirer, Nov 2021)",
    url: "https://business.inquirer.net/?p=334736",
  },
  lastMile: {
    label: "Last-mile delivery statistics compiled by ClickPost (2026)",
    url: "https://www.clickpost.ai/blog/last-mile-delivery-statistics",
  },
  lastMileProblems: {
    label: "GoBolt, Last Mile Delivery Problems (2026)",
    url: "https://www.gobolt.com/blog/last-mile-delivery-problems/",
  },
  appRetention: {
    label: "AppsFlyer retention benchmarks (via Stream, 2026)",
    url: "https://getstream.io/blog/app-retention-guide",
  },
  manualWork: {
    label: "Smartsheet, Automation in the Workplace",
    url: "https://www.smartsheet.com/content-center/product-news/automation/workers-waste-quarter-work-week-manual-repetitive-tasks",
  },
  phMsmeCost: {
    label: "ACCA & ASEAN-BAC Philippines, Ready to Grow: Digital pathways for ASEAN MSMEs (2026)",
    url: "https://www.accaglobal.com/content/dam/ACCA_Global/Technical/tech/acca-ready-to-grow.pdf",
  },
  phMsmeBarriers: {
    label: "Cordova et al., Digital Innovation and Entrepreneurial Success in the Philippine MSME Sector (2025)",
    url: "https://reference-global.com/article/10.2478/eoik-2025-0056",
  },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof sources;

export interface Stat {
  /** Number shown large. Integers animate; others render as-is. */
  value: number;
  /** Text after the number, e.g. "%" or "M". */
  suffix?: string;
  prefix?: string;
  /** One sentence in plain words. */
  label: string;
  source: SourceId;
}
