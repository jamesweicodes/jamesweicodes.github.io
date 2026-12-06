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
    title: "Program Manager – Financial Services Platforms",
    period: "2023 – Present",
    highlights: [
      "Owned the collections work-management platform that replaced spreadsheet execution with a system of record for captive portfolio operations.",
      "Partnered with data science on behavioral analytics and applied the findings to accounts-receivable strategy for the captive customer portfolio.",
      "Built centralized operational reporting so portfolio, collections, and payment performance no longer depended on manual pulls.",
      "Shipped customer-facing payment features with Software Engineering, Data, and Operations.",
      "Turned leasing, collections, and financial-platform regulation into scoped execution plans engineering could build.",
    ],
  },
  {
    title: "Associate Program Manager",
    period: "2022 – 2023",
    highlights: [
      "Ran leasing and collections programs with milestone and dependency tracking across engineering, analytics, and operations.",
      "Translated regulatory and analytical requirements into structured execution plans for engineering.",
    ],
  },
  {
    title: "Business Analyst",
    period: "2021 – 2022",
    highlights: [
      "Supported the scale-up of leasing and collections from a thin operating model into a data-driven organization.",
      "Mapped workflow gaps and partnered with engineering to replace manual steps with automation.",
    ],
  },
] as const;

export const experienceContent = {
  company: "Tesla, Inc.",
  division: "Financial Services",
  roles: teslaRoles,
} as const;

export const pmResume = {
  name: siteConfig.name,
  target: "Product Manager — platform, fintech, and AI products",
  location: siteConfig.location,
  email: siteConfig.email,
  phone: "(408) 802-2915",
  linkedin: siteConfig.links.linkedin,
  linkedinLabel: "linkedin.com/in/jamesweicodes",
  site: "https://jameswei.me",
  siteLabel: "jameswei.me",
  summary:
    "Computer science graduate and Tesla Financial Services operator, promoted from business analyst to associate program manager to program manager. Owns internal products for collections, payments, compliance, and operational reporting, and ships 0-to-1 AI products outside the day job. Seeking a product manager role on a platform, fintech, or AI product.",
  company: experienceContent.company,
  division: experienceContent.division,
  roles: teslaRoles,
  products: [
    {
      name: "VenueSpace",
      detail:
        "Defined and shipped an hourly event-space marketplace: intent-driven discovery, request-to-book, owner approval, and messaging.",
      href: "/venuespace/",
    },
    {
      name: "AI Property Intelligence",
      detail:
        "Address in, underwriting out — valuation, rent, risk, geography, and an investor report from public data.",
      href: "/property-intelligence/",
    },
    {
      name: "Venture Studio",
      detail:
        "Turns a raw product idea into a validation brief, MVP scope, AI workflow, and launch plan.",
      href: "/venture-studio/",
    },
    {
      name: "Real Estate Script Generator",
      detail:
        "Live Gemini tool that writes listing copy and social posts for real estate operators.",
      href: "/lab/script-generator/",
    },
  ],
  skills: [
    {
      label: "Product",
      items:
        "Problem framing, requirements, roadmap execution, stakeholder alignment, compliance-to-spec, prioritization",
    },
    {
      label: "Domain",
      items:
        "Fintech platforms, payments, collections, accounts receivable, leasing, captive portfolios",
    },
    {
      label: "Technical",
      items: "Python, SQL, Next.js, FastAPI, Gemini API, n8n, operational dashboards",
    },
  ],
  education: "B.S. Computer Science & Engineering — UC Merced",
  certifications: "Google Project Management Certificate · LSU Project Management",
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
  education: "B.S. Computer Science & Engineering — UC Merced",
  certifications: "Google Project Management Certificate · LSU Project Management",
  offScreen:
    "Off-Screen: Value-targeted crypto strategy, dialing in home espresso, multi-day trekking (Yosemite/Lassen), & NFL.",
} as const;
