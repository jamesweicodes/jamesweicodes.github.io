/**
 * Central content model for jameswei.me
 * Step 2–4 components will consume this data.
 */
export const siteConfig = {
  name: "James Robert Wei",
  tagline: "Program Manager. AI Builder. Cinematographer.",
  theme: "The Era of Implementation",
  location: "San Jose, CA",
  email: "James.wei.cs@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/jamesweicodes/",
    github: "https://github.com/jamesweicodes",
    youtube: "https://youtube.com",
  },
} as const;

export const heroContent = {
  headline: "James Robert Wei",
  subheadline: "Program Manager. AI Builder. Cinematographer.",
  themeLine:
    "The Era of Implementation — a permanent shift from planning to ruthless execution.",
  cta: { label: "Explore My Work", href: "#projects" },
} as const;

export const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "/resume" },
  { label: "Media", href: "#media" },
  { label: "Contact", href: "#contact" },
] as const;

const teslaRoles = [
  {
    title: "Program Manager, Financial Services Platforms",
    period: "2023 – Present",
    highlights: [
      {
        lead: "Global receivables",
        detail:
          "Deliver accounts-receivable and collections platform work across North America and EMEA — the US, the UK, and Germany — with Engineering, Legal, Finance, and Collections.",
      },
      {
        lead: "Predictive models",
        detail:
          "Sequence model initiatives with engineering leads and data scientists. That work contributed to improved accounts-receivable outcomes.",
      },
      {
        lead: "Work system",
        detail:
          "Replace fragmented manual coordination with a centralized work-management platform so technical stakeholders share one view of the work.",
      },
      {
        lead: "Launch system",
        detail:
          "Stand up repeatable launch processes and operating frameworks, and take program health, risks, decisions, and tradeoffs to executives.",
      },
      {
        lead: "Requirements",
        detail:
          "Turn operational and compliance needs into technical plans, trading scope, speed, and delivery risk.",
      },
      {
        lead: "Platform delivery",
        detail:
          "Lead financial platform, data, and automation programs across Software Engineering, Data Science, Product, and Operations.",
      },
    ],
  },
  {
    title: "Associate Program Manager, Financial Services Operations",
    period: "2022 – 2023",
    highlights: [
      {
        lead: "Parallel programs",
        detail:
          "Ran programs with internal and external dependencies through scaling phases, coordinating Engineering, Operations, and leadership.",
      },
      {
        lead: "Predictability",
        detail:
          "Clarified end-to-end workflows and set prioritization cadences between technical teams and business stakeholders.",
      },
    ],
  },
  {
    title: "Business Analyst, Financial Services & Leasing",
    period: "2021 – 2022",
    highlights: [
      {
        lead: "Operating scale",
        detail:
          "Helped move leasing operations from limited structure toward a data-driven organization, automating manual processes with Operations, Program Management, and Engineering.",
      },
    ],
  },
] as const;

export const experienceContent = {
  company: "Tesla, Inc.",
  division: "Financial Services",
  roles: teslaRoles,
} as const;

export const pmResume = {
  name: "James Wei",
  headline: "Technical Product & Program Leader",
  focus: "Financial platforms · Data · Automation",
  proof: "B.S. Computer Science & Engineering · Tesla Financial Services · US, UK, Germany",
  location: siteConfig.location,
  email: siteConfig.email,
  phone: "(408) 802-2915",
  linkedin: siteConfig.links.linkedin,
  linkedinLabel: "linkedin.com/in/jamesweicodes",
  site: "https://jameswei.me",
  siteLabel: "jameswei.me",
  summary:
    "Technical product and program leader with a computer science degree. At Tesla Financial Services, leads platform, data, and automation from ambiguous receivables and compliance problems through launch — across Engineering, Product, Data Science, Finance, Legal, and Operations. Builds in Python, SQL, APIs, and LLM workflows.",
  company: experienceContent.company,
  roles: teslaRoles,
  products: [
    {
      name: "VenueSpace",
      detail:
        "Hourly event-space marketplace: intent-driven discovery, request-to-book, owner approval, and messaging.",
      href: "/venuespace/",
    },
    {
      name: "AI Property Intelligence",
      detail:
        "Address to underwriting — valuation, rent, risk, geography, and an investor report. Next.js, FastAPI, public data.",
      href: "/property-intelligence/",
    },
    {
      name: "Venture Studio",
      detail: "Raw idea to a validation brief, MVP scope, and launch plan.",
      href: "/venture-studio/",
    },
    {
      name: "Script Generator",
      detail: "Gemini and n8n workflow that turns a listing into copy and social posts.",
      href: "/lab/script-generator/",
    },
  ],
  skills: [
    {
      label: "Product",
      items:
        "Roadmap execution, launch readiness, requirements translation, prioritization, dependency & risk, executive communication",
    },
    {
      label: "Domain",
      items:
        "Financial platforms, accounts receivable, collections, leasing, compliance, US / UK / Germany",
    },
    {
      label: "Technical",
      items:
        "Python, SQL, API integration, system architecture, Next.js, FastAPI, Gemini API, n8n, executive dashboards, Asana",
    },
  ],
  education: "University of California, Merced — B.S. Computer Science & Engineering, 2017–2021",
  certifications:
    "Google Project Management Professional Certificate · LSU Project Management Certificate, Estimation & Cost Benefit Analysis",
} as const;

export const projectsContent = [
  {
    id: "venuespace",
    title: "VenueSpace",
    description:
      "Hourly event-space marketplace MVP with intent-driven discovery, request-to-book validation, owner approvals, use-case reviews, and messaging.",
    stack: ["Next.js", "Marketplace UX", "Booking Flow", "Stripe-Ready"],
    status: "live" as const,
    href: "/venuespace/",
    github: null,
  },
  {
    id: "venture-studio",
    title: "Venture Studio",
    description:
      "New web application starter for turning raw product ideas into validation briefs, MVP scope, AI-assisted workflows, and launch plans.",
    stack: ["Next.js", "Product Ops", "AI Workflow", "Launch System"],
    status: "live" as const,
    href: "/venture-studio/",
    github: null,
  },
  {
    id: "property-intelligence",
    title: "AI Property Intelligence",
    description:
      "Full-stack real estate research app that turns an address into valuation, rent, risk, geography, and investor underwriting reports.",
    stack: ["Next.js", "FastAPI", "Public Data APIs", "AI Underwriting"],
    status: "live" as const,
    href: "/property-intelligence/",
    github: null,
  },
  {
    id: "event-space",
    title: "B2B Event Space Platform",
    description:
      "Commercial B2B application blueprint for event spaces — strategic pivots around zoning and business model design.",
    stack: ["Python", "Full-Stack Blueprint", "B2B Routing"],
    status: "blueprint" as const,
    href: null,
    github: null,
  },
  {
    id: "real-estate",
    title: "Real Estate Script Generator",
    description:
      "Web-based automation tool generating high-converting listing copy and social posts for real estate professionals.",
    stack: ["Python", "Gemini API", "n8n", "GitHub Copilot"],
    status: "live" as const,
    href: "/lab/script-generator/",
    github: null,
  },
  {
    id: "blackjack",
    title: "Blackjack Table",
    description:
      "Interactive browser blackjack with shuffled decks, soft ace scoring, dealer logic, and session stats.",
    stack: ["Next.js", "React", "Game Logic"],
    status: "playable" as const,
    href: "/blackjack",
    github: null,
  },
  {
    id: "market-insights",
    title: "Market Insights Pipeline",
    description:
      "Automated news scraping and script generation for finance-focused YouTube and TikTok content channels.",
    stack: ["Python", "Google AI Studio", "Gemini API", "n8n"],
    status: "pipeline" as const,
    href: null,
    github: null,
  },
] as const;

export const mediaContent = {
  ventures: [
    {
      id: "wealth-engine",
      title: "Wealth Engine Media",
      description: "Professional cinematography and brand storytelling.",
      platforms: ["Commercial", "Brand Film", "Documentary"],
    },
    {
      id: "market-insights-media",
      title: "Market Insights",
      description: "Finance-focused content for YouTube and TikTok.",
      platforms: ["YouTube", "TikTok"],
    },
  ],
  gear: ["Sony a7 IV", "DJI Osmo Pocket 3"],
  /** Placeholder reels — replace with actual video/thumbnail URLs in Step 4 */
  gallery: [
    { id: "1", title: "Brand Film — Wealth Engine", type: "video" as const, aspect: "16/9" as const },
    { id: "2", title: "Market Insights — Market Open", type: "video" as const, aspect: "9/16" as const },
    { id: "3", title: "Tesla Campus B-Roll", type: "photo" as const, aspect: "16/9" as const },
    { id: "4", title: "Product Launch Teaser", type: "video" as const, aspect: "16/9" as const },
    { id: "5", title: "Creator Setup — a7 IV", type: "photo" as const, aspect: "4/5" as const },
    { id: "6", title: "Finance Short — TikTok", type: "video" as const, aspect: "9/16" as const },
  ],
} as const;

export const techStack = [
  "Python",
  "n8n",
  "Google AI Studio",
  "Gemini API",
  "GitHub Copilot",
  "SQL & Dashboards",
  "Program Execution",
] as const;

export const contactContent = {
  education: "B.S. Computer Science & Engineering — UC Merced, 2017–2021",
  certifications:
    "Google Project Management Professional Certificate · LSU Project Management Certificate, Estimation & Cost Benefit Analysis",
  offScreen:
    "Off-Screen: Value-targeted crypto strategy, dialing in home espresso, multi-day trekking (Yosemite/Lassen), & NFL.",
} as const;
