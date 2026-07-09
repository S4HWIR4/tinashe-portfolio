import { db } from "./client.js";
import * as schema from "./schema.js";

async function seed() {
  await db
    .insert(schema.projects)
    .values([
      {
        slug: "helix-labs",
        client: "Helix Labs",
        title: "Lab automation platform built in 14 weeks",
        tagline: "A real-time orchestration layer for high-throughput wet labs.",
        summary:
          "Helix Labs needed to coordinate dozens of robotic instruments and human operators in a single, real-time interface. We rebuilt their core scheduler and shipped a production platform in a single quarter.",
        challenge:
          "Their legacy scheduler was a tangle of cron jobs and spreadsheets. Bench scientists were losing hours each day reconciling instrument state, and a single misrouted sample could cost a week of work.",
        outcome:
          "Within a month of launch, Helix increased assay throughput by 62% and reclaimed roughly 1,400 manual steps per week. The platform now runs every assay across three sites.",
        approach: JSON.stringify([
          "Embedded with their bench team for two weeks to map the actual workflow.",
          "Designed an event-sourced core so every instrument action is replayable and auditable.",
          "Shipped a real-time React UI backed by a typed websocket protocol.",
          "Cut over from the legacy system in three controlled phases with zero data loss.",
        ]),
        services: JSON.stringify(["Product Engineering", "Cloud & Platform", "Data"]),
        stack: JSON.stringify(["TypeScript", "React", "Node", "Postgres", "Kafka", "AWS"]),
        year: "2025",
        duration: "14 weeks",
        team: "4 engineers · 1 designer",
        industry: "Biotech SaaS",
        metric: "+62% throughput",
        metrics: JSON.stringify([
          { label: "Throughput", value: "+62%" },
          { label: "Manual steps removed", value: "1,400/wk" },
          { label: "Time to v1", value: "14 wks" },
          { label: "p95 latency", value: "85ms" },
        ]),
        quoteText:
          "Mudenga moved faster than any vendor we've worked with — and they shipped code we still extend two years later.",
        quoteAuthor: "Amara Kone",
        quoteRole: "CTO · Helix Labs",
        nextSlug: "parafin",
        published: true,
        sortOrder: 1,
      },
      {
        slug: "parafin",
        client: "Parafin",
        title: "Underwriting engine rebuilt on event-driven core",
        tagline: "From batch overnight scoring to sub-second decisions.",
        summary:
          "Parafin's underwriting stack couldn't keep up with their growth. We migrated them off batch processing to an event-driven core that scores in real time without rewriting their data science.",
        challenge:
          "Decisions ran nightly, which meant merchants waited up to 24 hours for capital. Every model release required a maintenance window, and on-call was burning out the team.",
        outcome:
          "Parafin now decides on capital in under 120ms at p95. The data science team ships new model versions weekly with zero downtime, and approval rates lifted 8.4%.",
        approach: JSON.stringify([
          "Carved a thin façade over the legacy system to enable strangler-pattern migration.",
          "Stood up a feature store backed by Kafka and Snowflake.",
          "Wrapped models in a versioned serving runtime with shadow-traffic evaluation.",
          "Introduced SLO-based on-call and reduced page volume by 78%.",
        ]),
        services: JSON.stringify(["Modernisation", "Data", "Reliability"]),
        stack: JSON.stringify(["Go", "Kafka", "Snowflake", "Python", "Terraform", "GCP"]),
        year: "2025",
        duration: "9 months",
        team: "5 engineers",
        industry: "Fintech",
        metric: "120ms p95",
        metrics: JSON.stringify([
          { label: "Decision p95", value: "120ms" },
          { label: "Daily decisions", value: "2.4M" },
          { label: "Model versions live", value: "11" },
          { label: "Approval lift", value: "+8.4%" },
        ]),
        nextSlug: "orbital",
        published: true,
        sortOrder: 2,
      },
      {
        slug: "orbital",
        client: "Orbital",
        title: "Route optimisation agents for last-mile fleet",
        tagline: "An LLM-assisted dispatcher that thinks like a senior controller.",
        summary:
          "Orbital wanted to augment — not replace — their human dispatchers. We built an agentic system that proposes route changes, explains its reasoning, and learns from controller overrides.",
        challenge:
          "Pure optimisation engines couldn't account for soft constraints — driver preferences, customer relationships, edge cases. Dispatchers ignored the suggestions, defeating the point.",
        outcome:
          "Orbital cut fuel costs 18% and dispatcher cognitive load 40% within a single quarter — all while increasing on-time delivery rates.",
        approach: JSON.stringify([
          "Combined OR-Tools optimisation with an LLM reasoning layer for explanations.",
          "Built a tight UI loop where every suggestion is one keystroke to accept or override.",
          "Captured overrides as preference signals to fine-tune the constraint weights.",
          "Shipped behind a controller-by-controller rollout with measurable A/B comparison.",
        ]),
        services: JSON.stringify(["AI Integration", "Product Engineering"]),
        stack: JSON.stringify(["Python", "FastAPI", "OR-Tools", "OpenAI", "Postgres", "React"]),
        year: "2024",
        duration: "20 weeks",
        team: "3 engineers · 1 ML",
        industry: "Logistics",
        metric: "−18% fuel cost",
        metrics: JSON.stringify([
          { label: "Fuel cost", value: "−18%" },
          { label: "On-time delivery", value: "+12%" },
          { label: "Dispatcher load", value: "−40%" },
          { label: "Fleet vehicles", value: "1,800+" },
        ]),
        nextSlug: "lumen-ai",
        published: true,
        sortOrder: 3,
      },
      {
        slug: "lumen-ai",
        client: "Lumen AI",
        title: "Multi-tenant RAG infrastructure with strict SLAs",
        tagline: "A retrieval platform engineered for enterprise contracts.",
        summary:
          "Lumen needed RAG infrastructure that could pass enterprise security review and hold a 99.9% SLA. We built it.",
        challenge:
          "Their prototype worked beautifully for single tenants but couldn't isolate data, scale ingestion, or survive a noisy neighbour. Sales was losing deals on architecture review calls.",
        outcome:
          "Lumen closed three enterprise contracts within 60 days of launch. The platform has held 99.95% uptime across 240+ tenants with no significant incidents.",
        approach: JSON.stringify([
          "Designed strict per-tenant isolation at the index, queue, and key levels.",
          "Built an ingestion pipeline that handles 50GB/day with backpressure and retries.",
          "Introduced evals as a first-class CI artifact — every PR runs against a graded suite.",
          "Hardened the platform to SOC2 and ISO 27001 readiness in parallel.",
        ]),
        services: JSON.stringify(["AI Integration", "Cloud & Platform", "Reliability"]),
        stack: JSON.stringify(["TypeScript", "pgvector", "Pinecone", "K8s", "AWS"]),
        year: "2024",
        duration: "6 months",
        team: "4 engineers",
        industry: "AI Platform",
        metric: "99.95% uptime",
        metrics: JSON.stringify([
          { label: "Uptime", value: "99.95%" },
          { label: "Tenants", value: "240+" },
          { label: "Queries/day", value: "18M" },
          { label: "p99 retrieval", value: "210ms" },
        ]),
        nextSlug: "helix-labs",
        published: true,
        sortOrder: 4,
      },
    ])
    .onConflictDoNothing({ target: schema.projects.slug });

  await db
    .insert(schema.packages)
    .values([
      {
        slug: "sprint",
        name: "Sprint",
        tagline: "Prove an idea fast.",
        price: "$24k",
        cadence: "fixed fee",
        duration: "2–3 weeks",
        bestFor: "Founders validating a concept or teams needing a credible prototype.",
        features: JSON.stringify([
          "Discovery + technical brief",
          "Working prototype on staging",
          "1 senior engineer + design support",
          "Daily updates · Friday demo",
          "Source code handover",
        ]),
        highlight: false,
        sortOrder: 1,
        visible: true,
      },
      {
        slug: "build",
        name: "Build",
        tagline: "Ship a production v1.",
        price: "from $85k",
        cadence: "per engagement",
        duration: "8–14 weeks",
        bestFor: "Teams ready to launch a real product to real users.",
        features: JSON.stringify([
          "Dedicated 3-person pod",
          "Full design + engineering ownership",
          "CI/CD, tests, observability included",
          "Two-week sprints, Friday demos",
          "30 days of post-launch support",
          "SOC2-ready foundations",
        ]),
        highlight: true,
        sortOrder: 2,
        visible: true,
      },
      {
        slug: "scale",
        name: "Scale",
        tagline: "Operate and grow.",
        price: "from $32k",
        cadence: "per month",
        duration: "ongoing",
        bestFor: "Live products that need senior eyes on reliability, AI, or velocity.",
        features: JSON.stringify([
          "Embedded pod (2–6 engineers)",
          "On-call + SLO ownership",
          "Quarterly architecture reviews",
          "Feature roadmap co-owned with PM",
          "Direct Slack channel · same-day response",
        ]),
        highlight: false,
        sortOrder: 3,
        visible: true,
      },
      {
        slug: "audit",
        name: "Audit",
        tagline: "Independent senior review.",
        price: "$12k",
        cadence: "fixed fee",
        duration: "1 week",
        bestFor: "Teams seeking a sharp, written second opinion before a big bet.",
        features: JSON.stringify([
          "Full codebase + architecture review",
          "Security and reliability gap analysis",
          "Written report with prioritised actions",
          "Executive readout call",
        ]),
        highlight: false,
        sortOrder: 4,
        visible: true,
      },
    ])
    .onConflictDoNothing({ target: schema.packages.slug });

  await db
    .insert(schema.serviceAreas)
    .values([
      {
        name: "Product Engineering",
        description:
          "End-to-end web and mobile applications, designed and built by senior engineers.",
        outcomes: JSON.stringify([
          "Greenfield v1 in 8–14 weeks",
          "Production-grade from day one",
          "Full code ownership",
        ]),
        sortOrder: 1,
        visible: true,
      },
      {
        name: "AI Integration",
        description:
          "RAG, agents, and LLM features that ship — with evals, guardrails, and cost discipline.",
        outcomes: JSON.stringify([
          "Measurable quality bars",
          "Latency and cost SLOs",
          "Human-in-the-loop UX",
        ]),
        sortOrder: 2,
        visible: true,
      },
      {
        name: "Cloud & Platform",
        description: "IaC, CI/CD, and platform engineering on AWS, GCP, or Azure.",
        outcomes: JSON.stringify([
          "Reproducible environments",
          "Cost transparency",
          "Self-serve developer flow",
        ]),
        sortOrder: 3,
        visible: true,
      },
      {
        name: "Modernisation",
        description:
          "Carve, refactor, and replace legacy systems incrementally — without downtime.",
        outcomes: JSON.stringify([
          "Strangler-pattern migrations",
          "Zero-downtime cutovers",
          "Test coverage that holds",
        ]),
        sortOrder: 4,
        visible: true,
      },
      {
        name: "Full-Stack Web Development",
        description: "Complete web applications from database to UI, shipped on time.",
        outcomes: JSON.stringify([
          "React + Node + Postgres",
          "Mobile-responsive",
          "SEO-ready",
        ]),
        sortOrder: 5,
        visible: true,
      },
      {
        name: "Technical Mentorship",
        description: "One-on-one and group mentorship for developers at all levels.",
        outcomes: JSON.stringify([
          "Code reviews",
          "Architecture walkthroughs",
          "Career guidance",
        ]),
        sortOrder: 6,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.processSteps)
    .values([
      {
        stepNumber: "01",
        title: "Discovery call",
        body: "We spend 60 minutes mapping your problem, constraints, and definition of done. I'll ask hard questions and tell you honestly if the scope is right.",
        week: "Week 1",
        sortOrder: 1,
        visible: true,
      },
      {
        stepNumber: "02",
        title: "Technical brief",
        body: "I write a short spec — user stories, system boundaries, tech choices, and risks. You review and sign off before a line of code is written.",
        week: "Week 1–2",
        sortOrder: 2,
        visible: true,
      },
      {
        stepNumber: "03",
        title: "Build sprints",
        body: "Two-week sprints with a Friday demo every cycle. You see working software early and can redirect as priorities shift.",
        week: "Week 2–10",
        sortOrder: 3,
        visible: true,
      },
      {
        stepNumber: "04",
        title: "Review & QA",
        body: "Every feature is tested against the brief. I run automated tests, manual edge-case checks, and a performance pass before staging.",
        week: "Week 10–12",
        sortOrder: 4,
        visible: true,
      },
      {
        stepNumber: "05",
        title: "Deploy & handover",
        body: "Production deploy with monitoring in place. I hand over the repo, runbooks, and a recorded walkthrough so your team can own it from day one.",
        week: "Week 12–14",
        sortOrder: 5,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.skills)
    .values([
      { name: "React / Next.js", percent: 95, sortOrder: 1, visible: true },
      { name: "TypeScript", percent: 92, sortOrder: 2, visible: true },
      { name: "Node.js", percent: 88, sortOrder: 3, visible: true },
      { name: "Laravel / PHP", percent: 85, sortOrder: 4, visible: true },
      { name: "PostgreSQL", percent: 87, sortOrder: 5, visible: true },
      { name: "AWS / Cloud", percent: 80, sortOrder: 6, visible: true },
      { name: "Python", percent: 78, sortOrder: 7, visible: true },
      { name: "Docker / DevOps", percent: 75, sortOrder: 8, visible: true },
    ])
    .onConflictDoNothing({ target: schema.skills.name });

  await db
    .insert(schema.experiences)
    .values([
      {
        role: "Senior Software Engineer",
        company: "Freelance / Mudenga",
        period: "2022 – present",
        description:
          "Building production web, mobile, and AI systems for startups and scale-ups across fintech, biotech, logistics, and AI platforms.",
        sortOrder: 1,
        visible: true,
      },
      {
        role: "Full-Stack Developer",
        company: "TechZim",
        period: "2020 – 2022",
        description:
          "Led frontend architecture for Zimbabwe's largest tech media platform. Shipped a full redesign and cut page load times by 60%.",
        sortOrder: 2,
        visible: true,
      },
      {
        role: "Software Developer",
        company: "Sasai Fintech",
        period: "2018 – 2020",
        description:
          "Core contributor to mobile money and remittance features serving 2M+ users across Southern Africa.",
        sortOrder: 3,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.education)
    .values([
      {
        qualification: "BSc Computer Science",
        institution: "University of Zimbabwe",
        period: "2014 – 2018",
        description: "Focus on algorithms, distributed systems, and software engineering.",
        sortOrder: 1,
        visible: true,
      },
      {
        qualification: "AWS Solutions Architect Associate",
        institution: "Amazon Web Services",
        period: "2021",
        description: null,
        sortOrder: 2,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.certifications)
    .values([
      {
        title: "AWS Solutions Architect – Associate",
        issuer: "Amazon Web Services",
        yearRange: "2021 – present",
        status: "Active",
        sortOrder: 1,
        visible: true,
      },
      {
        title: "Professional Scrum Master I",
        issuer: "Scrum.org",
        yearRange: "2020 – present",
        status: "Active",
        sortOrder: 2,
        visible: true,
      },
      {
        title: "Google Cloud Associate Engineer",
        issuer: "Google Cloud",
        yearRange: "2022 – present",
        status: "Active",
        sortOrder: 3,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.aboutHighlights)
    .values([
      { label: "Full-Stack Web Development", sortOrder: 1, visible: true },
      { label: "AI-Assisted Engineering", sortOrder: 2, visible: true },
      { label: "Systems & Cloud Deployment", sortOrder: 3, visible: true },
      { label: "Technical Mentorship", sortOrder: 4, visible: true },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.testimonials)
    .values([
      {
        author: "Amara Kone",
        role: "CTO",
        company: "Helix Labs",
        quote:
          "Mudenga moved faster than any vendor we've worked with — and they shipped code we still extend two years later.",
        featured: true,
        sortOrder: 1,
        visible: true,
      },
      {
        author: "Sarah Mitchell",
        role: "Head of Product",
        company: "Parafin",
        quote:
          "Tinashe has an exceptional ability to understand a business problem and translate it into a technical solution that actually works in production.",
        featured: false,
        sortOrder: 2,
        visible: true,
      },
      {
        author: "James Osei",
        role: "CEO",
        company: "Orbital",
        quote:
          "We've worked with bigger agencies and none of them came close to the quality and speed we got. Highly recommend.",
        featured: false,
        sortOrder: 3,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.trustedBrands)
    .values([
      { name: "Helix Labs", sortOrder: 1, visible: true },
      { name: "Parafin", sortOrder: 2, visible: true },
      { name: "Orbital", sortOrder: 3, visible: true },
      { name: "Lumen AI", sortOrder: 4, visible: true },
      { name: "TechZim", sortOrder: 5, visible: true },
      { name: "Sasai Fintech", sortOrder: 6, visible: true },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.siteSettings)
    .values([
      {
        key: "hero",
        value: JSON.stringify({
          eyebrow: "Software Engineer · Harare, Zimbabwe",
          greeting: "// zvirisei, world",
          name_top: "Tinashe Marufu",
          name_bottom: "builds software.",
          subtitle:
            "Freelance software engineer shipping production web, mobile, and AI systems. I work solo, ship fast, and leave a codebase your team will actually enjoy.",
          cta_primary: "Start a project",
          cta_secondary: "Download CV",
          availability: "Accepting 1 project · next quarter",
          portrait_url: "",
        }),
      },
      {
        key: "social",
        value: JSON.stringify({ github: "", linkedin: "" }),
      },
      {
        key: "stats",
        value: JSON.stringify({
          items: [
            { value: "4+", label: "Years shipping" },
            { value: "20+", label: "Web apps shipped" },
            { value: "60+", label: "Devs trained" },
            { value: "0", label: "Missed deadlines" },
          ],
        }),
      },
      {
        key: "about",
        value: JSON.stringify({
          eyebrow: "About Me",
          heading: "Innovative software engineer crafting cutting-edge solutions.",
          body: "I thrive on the challenges that programming presents and enjoy working on projects that push the boundaries of what is possible.",
        }),
      },
      {
        key: "theme",
        value: JSON.stringify({ default_mode: "dark", allow_user_toggle: true }),
      },
      {
        key: "tech_stack",
        value: JSON.stringify({
          groups: [
            { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"] },
            { label: "Backend", items: ["Node.js", "Laravel", "PHP", "Python", "REST & GraphQL"] },
            { label: "Data & Cloud", items: ["PostgreSQL", "Turso", "Redis", "Vercel", "AWS"] },
            { label: "Tooling", items: ["Figma", "Git / GitHub", "Docker", "Vitest", "Sentry"] },
          ],
        }),
      },
      {
        key: "ai_workflow",
        value: JSON.stringify({
          eyebrow: "AI-Assisted Workflow",
          heading_top: "AI does the typing.",
          heading_bottom: "I do the engineering.",
          subtitle:
            "I ship 2–3× faster with AI in the loop — without the slop. Every line is read, typed, and tested before it touches your repo.",
          tools: ["Cursor", "Claude Code", "Windsurf", "Vercel v0", "Warp", "Perplexity"],
          steps: [
            {
              k: "01",
              title: "Spec, not vibes",
              body: "Every feature starts with a written brief — user story, edge cases, acceptance criteria. The AI gets the same context I would give a junior dev.",
            },
            {
              k: "02",
              title: "AI drafts, I architect",
              body: "Cursor + Claude generate the first pass against my plan. I own the architecture, file boundaries, and data contracts — the AI fills in the lines.",
            },
            {
              k: "03",
              title: "Review like it's a PR",
              body: "Every generated diff gets read line-by-line. Naming, types, and side effects are scrutinised. If I wouldn't merge it from a human, it doesn't ship.",
            },
            {
              k: "04",
              title: "Tests and types as guardrails",
              body: "TypeScript end-to-end and tests around the risky bits. The AI is fast — types and tests are how I keep it honest.",
            },
            {
              k: "05",
              title: "Ship, measure, iterate",
              body: "Small PRs, frequent deploys, observability from day one. Faster loops mean I catch the AI's bad days before you do.",
            },
          ],
        }),
      },
      {
        key: "cta",
        value: JSON.stringify({
          eyebrow: "Get in touch",
          heading_top: "Got something",
          heading_bottom: "to build?",
          subtitle:
            "Tell me what you are working on. I will reply within one business day with an honest take on whether I am the right fit — and if I am, a short plan.",
        }),
      },
      {
        key: "contact",
        value: JSON.stringify({
          email: "tinashe@mudenga.dev",
          phone: "",
          location: "Harare, Zimbabwe",
        }),
      },
    ])
    .onConflictDoNothing({ target: schema.siteSettings.key });

  console.log("Seed complete");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
