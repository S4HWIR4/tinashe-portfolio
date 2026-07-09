export const DEFAULT_SITE_SETTINGS = {
  hero: {
    eyebrow: "Software Engineer - Harare, Zimbabwe",
    greeting: "// zvirisei, world",
    name_top: "Tinashe Marufu",
    name_bottom: "builds software.",
    subtitle:
      "Freelance software engineer shipping production web, mobile, and AI systems. I work solo, ship fast, and leave a codebase your team will actually enjoy.",
    cta_primary: "Start a project",
    cta_secondary: "Download CV",
    availability: "Accepting 1 project - next quarter",
    portrait_url: "",
  },
  social: {
    github: "",
    linkedin: "",
    old_portfolio: "",
  },
  stats: {
    items: [
      { value: "4+", label: "Years shipping" },
      { value: "20+", label: "Web apps shipped" },
      { value: "60+", label: "Devs trained" },
      { value: "0", label: "Missed deadlines" },
    ],
  },
  about: {
    eyebrow: "About Me",
    heading: "Innovative software engineer crafting cutting-edge solutions.",
    body: "I thrive on the challenges that programming presents and enjoy working on projects that push the boundaries of what is possible.",
    image_url: "",
  },
  theme: {
    default_mode: "dark",
    allow_user_toggle: true,
  },
  tech_stack: {
    groups: [
      { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"] },
      { label: "Backend", items: ["Node.js", "Laravel", "PHP", "Python", "REST & GraphQL"] },
      { label: "Data & Cloud", items: ["PostgreSQL", "Turso", "Redis", "Vercel", "AWS"] },
      { label: "Tooling", items: ["Figma", "Git / GitHub", "Docker", "Vitest", "Sentry"] },
    ],
  },
  ai_workflow: {
    eyebrow: "AI-Assisted Workflow",
    heading_top: "AI does the typing.",
    heading_bottom: "I do the engineering.",
    subtitle:
      "I ship 2-3x faster with AI in the loop without the slop. Every line is read, typed, and tested before it touches your repo.",
    tools: ["Cursor", "Claude Code", "Windsurf", "Vercel v0", "Warp", "Perplexity"],
    steps: [
      {
        k: "01",
        title: "Spec, not vibes",
        body: "Every feature starts with a written brief: user story, edge cases, acceptance criteria. The AI gets the same context I would give a junior dev.",
      },
      {
        k: "02",
        title: "AI drafts, I architect",
        body: "Cursor and Claude generate the first pass against my plan. I own the architecture, file boundaries, and data contracts; the AI fills in the lines.",
      },
      {
        k: "03",
        title: "Review like it's a PR",
        body: "Every generated diff gets read line-by-line. Naming, types, and side effects are scrutinised. If I would not merge it from a human, it does not ship.",
      },
      {
        k: "04",
        title: "Tests and types as guardrails",
        body: "TypeScript end-to-end and tests around the risky bits. The AI is fast; types and tests are how I keep it honest.",
      },
      {
        k: "05",
        title: "Ship, measure, iterate",
        body: "Small PRs, frequent deploys, observability from day one. Faster loops mean I catch AI issues before they reach users.",
      },
    ],
  },
  cta: {
    eyebrow: "Get in touch",
    heading_top: "Got something",
    heading_bottom: "to build?",
    subtitle:
      "Tell me what you are working on. I will reply within one business day with an honest take on whether I am the right fit and, if I am, a short plan.",
  },
  contact: {
    email: "tinashe@mudenga.dev",
    press_email: "",
    phone: "",
    location: "Harare, Zimbabwe",
    hours: "",
  },
  footer: {
    tagline: "Software engineer crafting cutting-edge solutions.",
    copyright_name: "Tinashe Marufu",
    privacy_url: "",
    terms_url: "",
  },
  seo: {
    title: "Tinashe Marufu - Software Engineer - Harare, Zimbabwe",
    description:
      "Tinashe Marufu, software engineer based in Harare, Zimbabwe. Building production web, mobile, and AI systems for ambitious teams.",
  },
} satisfies Record<string, Record<string, unknown>>;

export type SiteSettingKey = keyof typeof DEFAULT_SITE_SETTINGS;

export function getDefaultSiteSetting(key: string): Record<string, unknown> | undefined {
  const value = DEFAULT_SITE_SETTINGS[key as SiteSettingKey];
  if (!value) return undefined;
  return JSON.parse(JSON.stringify(value)) as Record<string, unknown>;
}
