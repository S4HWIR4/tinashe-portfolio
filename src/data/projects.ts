export type Project = {
  slug: string;
  client: string;
  industry: string;
  title: string;
  tagline: string;
  metric: string;
  metrics: { label: string; value: string }[];
  year: string;
  duration: string;
  team: string;
  services: string[];
  stack: string[];
  summary: string;
  challenge: string;
  approach: string[];
  outcome: string;
  quote?: { text: string; author: string; role: string };
  next?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "helix-labs",
    client: "Helix Labs",
    industry: "Biotech SaaS",
    title: "Lab automation platform built in 14 weeks",
    tagline: "A real-time orchestration layer for high-throughput wet labs.",
    metric: "+62% throughput",
    metrics: [
      { label: "Throughput", value: "+62%" },
      { label: "Manual steps removed", value: "1,400/wk" },
      { label: "Time to v1", value: "14 wks" },
      { label: "p95 latency", value: "85ms" },
    ],
    year: "2025",
    duration: "14 weeks",
    team: "4 engineers · 1 designer",
    services: ["Product Engineering", "Cloud & Platform", "Data"],
    stack: ["TypeScript", "React", "Node", "Postgres", "Kafka", "AWS"],
    summary:
      "Helix Labs needed to coordinate dozens of robotic instruments and human operators in a single, real-time interface. We rebuilt their core scheduler and shipped a production platform in a single quarter.",
    challenge:
      "Their legacy scheduler was a tangle of cron jobs and spreadsheets. Bench scientists were losing hours each day reconciling instrument state, and a single misrouted sample could cost a week of work.",
    approach: [
      "Embedded with their bench team for two weeks to map the actual workflow.",
      "Designed an event-sourced core so every instrument action is replayable and auditable.",
      "Shipped a real-time React UI backed by a typed websocket protocol.",
      "Cut over from the legacy system in three controlled phases with zero data loss.",
    ],
    outcome:
      "Within a month of launch, Helix increased assay throughput by 62% and reclaimed roughly 1,400 manual steps per week. The platform now runs every assay across three sites.",
    quote: {
      text: "Mudenga moved faster than any vendor we've worked with — and they shipped code we still extend two years later.",
      author: "Amara Kone",
      role: "CTO · Helix Labs",
    },
    next: "parafin",
  },
  {
    slug: "parafin",
    client: "Parafin",
    industry: "Fintech",
    title: "Underwriting engine rebuilt on event-driven core",
    tagline: "From batch overnight scoring to sub-second decisions.",
    metric: "120ms p95",
    metrics: [
      { label: "Decision p95", value: "120ms" },
      { label: "Daily decisions", value: "2.4M" },
      { label: "Model versions live", value: "11" },
      { label: "Approval lift", value: "+8.4%" },
    ],
    year: "2025",
    duration: "9 months",
    team: "5 engineers",
    services: ["Modernisation", "Data", "Reliability"],
    stack: ["Go", "Kafka", "Snowflake", "Python", "Terraform", "GCP"],
    summary:
      "Parafin's underwriting stack couldn't keep up with their growth. We migrated them off batch processing to an event-driven core that scores in real time without rewriting their data science.",
    challenge:
      "Decisions ran nightly, which meant merchants waited up to 24 hours for capital. Every model release required a maintenance window, and on-call was burning out the team.",
    approach: [
      "Carved a thin façade over the legacy system to enable strangler-pattern migration.",
      "Stood up a feature store backed by Kafka and Snowflake.",
      "Wrapped models in a versioned serving runtime with shadow-traffic evaluation.",
      "Introduced SLO-based on-call and reduced page volume by 78%.",
    ],
    outcome:
      "Parafin now decides on capital in under 120ms at p95. The data science team ships new model versions weekly with zero downtime, and approval rates lifted 8.4%.",
    next: "orbital",
  },
  {
    slug: "orbital",
    client: "Orbital",
    industry: "Logistics",
    title: "Route optimisation agents for last-mile fleet",
    tagline: "An LLM-assisted dispatcher that thinks like a senior controller.",
    metric: "−18% fuel cost",
    metrics: [
      { label: "Fuel cost", value: "−18%" },
      { label: "On-time delivery", value: "+12%" },
      { label: "Dispatcher load", value: "−40%" },
      { label: "Fleet vehicles", value: "1,800+" },
    ],
    year: "2024",
    duration: "20 weeks",
    team: "3 engineers · 1 ML",
    services: ["AI Integration", "Product Engineering"],
    stack: ["Python", "FastAPI", "OR-Tools", "OpenAI", "Postgres", "React"],
    summary:
      "Orbital wanted to augment — not replace — their human dispatchers. We built an agentic system that proposes route changes, explains its reasoning, and learns from controller overrides.",
    challenge:
      "Pure optimisation engines couldn't account for soft constraints — driver preferences, customer relationships, edge cases. Dispatchers ignored the suggestions, defeating the point.",
    approach: [
      "Combined OR-Tools optimisation with an LLM reasoning layer for explanations.",
      "Built a tight UI loop where every suggestion is one keystroke to accept or override.",
      "Captured overrides as preference signals to fine-tune the constraint weights.",
      "Shipped behind a controller-by-controller rollout with measurable A/B comparison.",
    ],
    outcome:
      "Orbital cut fuel costs 18% and dispatcher cognitive load 40% within a single quarter — all while increasing on-time delivery rates.",
    next: "lumen-ai",
  },
  {
    slug: "lumen-ai",
    client: "Lumen AI",
    industry: "AI Platform",
    title: "Multi-tenant RAG infrastructure with strict SLAs",
    tagline: "A retrieval platform engineered for enterprise contracts.",
    metric: "99.95% uptime",
    metrics: [
      { label: "Uptime", value: "99.95%" },
      { label: "Tenants", value: "240+" },
      { label: "Queries/day", value: "18M" },
      { label: "p99 retrieval", value: "210ms" },
    ],
    year: "2024",
    duration: "6 months",
    team: "4 engineers",
    services: ["AI Integration", "Cloud & Platform", "Reliability"],
    stack: ["TypeScript", "pgvector", "Pinecone", "K8s", "AWS"],
    summary:
      "Lumen needed RAG infrastructure that could pass enterprise security review and hold a 99.9% SLA. We built it.",
    challenge:
      "Their prototype worked beautifully for single tenants but couldn't isolate data, scale ingestion, or survive a noisy neighbour. Sales was losing deals on architecture review calls.",
    approach: [
      "Designed strict per-tenant isolation at the index, queue, and key levels.",
      "Built an ingestion pipeline that handles 50GB/day with backpressure and retries.",
      "Introduced evals as a first-class CI artifact — every PR runs against a graded suite.",
      "Hardened the platform to SOC2 and ISO 27001 readiness in parallel.",
    ],
    outcome:
      "Lumen closed three enterprise contracts within 60 days of launch. The platform has held 99.95% uptime across 240+ tenants with no significant incidents.",
    next: "helix-labs",
  },
];

export const getProject = (slug: string) =>
  PROJECTS.find((p) => p.slug === slug);
