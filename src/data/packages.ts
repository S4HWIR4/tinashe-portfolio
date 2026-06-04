export type Package = {
  slug: string;
  name: string;
  tagline: string;
  price: string;
  cadence: string;
  duration: string;
  bestFor: string;
  features: string[];
  highlight?: boolean;
};

export const PACKAGES: Package[] = [
  {
    slug: "sprint",
    name: "Sprint",
    tagline: "Prove an idea fast.",
    price: "$24k",
    cadence: "fixed fee",
    duration: "2–3 weeks",
    bestFor: "Founders validating a concept or teams needing a credible prototype.",
    features: [
      "Discovery + technical brief",
      "Working prototype on staging",
      "1 senior engineer + design support",
      "Daily updates · Friday demo",
      "Source code handover",
    ],
  },
  {
    slug: "build",
    name: "Build",
    tagline: "Ship a production v1.",
    price: "from $85k",
    cadence: "per engagement",
    duration: "8–14 weeks",
    bestFor: "Teams ready to launch a real product to real users.",
    highlight: true,
    features: [
      "Dedicated 3-person pod",
      "Full design + engineering ownership",
      "CI/CD, tests, observability included",
      "Two-week sprints, Friday demos",
      "30 days of post-launch support",
      "SOC2-ready foundations",
    ],
  },
  {
    slug: "scale",
    name: "Scale",
    tagline: "Operate and grow.",
    price: "from $32k",
    cadence: "per month",
    duration: "ongoing",
    bestFor: "Live products that need senior eyes on reliability, AI, or velocity.",
    features: [
      "Embedded pod (2–6 engineers)",
      "On-call + SLO ownership",
      "Quarterly architecture reviews",
      "Feature roadmap co-owned with PM",
      "Direct Slack channel · same-day response",
    ],
  },
  {
    slug: "audit",
    name: "Audit",
    tagline: "Independent senior review.",
    price: "$12k",
    cadence: "fixed fee",
    duration: "1 week",
    bestFor: "Teams seeking a sharp, written second opinion before a big bet.",
    features: [
      "Full codebase + architecture review",
      "Security and reliability gap analysis",
      "Written report with prioritised actions",
      "Executive readout call",
    ],
  },
];

export type ServiceArea = {
  name: string;
  description: string;
  outcomes: string[];
};

export const SERVICE_AREAS: ServiceArea[] = [
  {
    name: "Product Engineering",
    description: "End-to-end web and mobile applications, designed and built by senior engineers.",
    outcomes: ["Greenfield v1 in 8–14 weeks", "Production-grade from day one", "Full code ownership"],
  },
  {
    name: "AI Integration",
    description: "RAG, agents, and LLM features that ship — with evals, guardrails, and cost discipline.",
    outcomes: ["Measurable quality bars", "Latency and cost SLOs", "Human-in-the-loop UX"],
  },
  {
    name: "Cloud & Platform",
    description: "IaC, CI/CD, and platform engineering on AWS, GCP, or Azure.",
    outcomes: ["Reproducible environments", "Cost transparency", "Self-serve developer flow"],
  },
  {
    name: "Modernisation",
    description: "Carve, refactor, and replace legacy systems incrementally — without downtime.",
    outcomes: ["Strangler-pattern migrations", "Zero-downtime cutovers", "Test coverage that holds"],
  },
];
