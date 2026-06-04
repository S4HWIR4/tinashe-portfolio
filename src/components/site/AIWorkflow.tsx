import { Sticker, StripeBar } from "@/components/site/Decor";
import { useSiteSetting } from "@/hooks/use-content";

type Step = { k: string; title: string; body: string };
type AIWorkflowCopy = {
  eyebrow?: string;
  heading_top?: string;
  heading_bottom?: string;
  subtitle?: string;
  tools?: string[];
  steps?: Step[];
};

const FALLBACK_STEPS: Step[] = [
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
];

const FALLBACK_TOOLS = [
  "Cursor",
  "Claude Code",
  "Windsurf",
  "Vercel v0",
  "Warp",
  "Perplexity",
];

export const AIWorkflow = () => {
  const { data } = useSiteSetting<AIWorkflowCopy>("ai_workflow");
  const steps = data?.steps?.length ? data.steps : FALLBACK_STEPS;
  const tools = data?.tools?.length ? data.tools : FALLBACK_TOOLS;
  return (
    <section
      id="ai-workflow"
      className="hairline relative overflow-hidden border-t border-border bg-background py-24 text-foreground md:py-32"
    >
      <Sticker
        emoji="🤖"
        label="ai + me"
        variant="orange"
        className="absolute left-6 top-10 hidden md:flex"
      />
      <Sticker
        emoji="✅"
        label="reviewed by a human"
        variant="green"
        className="absolute right-6 top-16 hidden md:flex"
      />
      <StripeBar className="absolute -left-10 bottom-10 h-3 w-48 rotate-[-6deg]" reveal />

      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="eyebrow mb-6">{data?.eyebrow ?? "AI-Assisted Workflow"}</span>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-[1] tracking-tight md:text-5xl text-balance">
              {data?.heading_top ?? "AI does the typing."}
              <br />
              {data?.heading_bottom ?? "I do the engineering."}
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
              {data?.subtitle ??
                "I ship 2–3× faster with AI in the loop — without the slop. Every line is read, typed, and tested before it touches your repo."}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {tools.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <ol className="relative lg:col-span-8">
            <span className="absolute bottom-2 left-[11px] top-2 w-px bg-border" aria-hidden />
            {steps.map((s) => (
              <li key={s.k} className="reveal relative pb-10 pl-12 last:pb-0">
                <span
                  className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background font-mono text-[10px]"
                  style={{ color: "hsl(var(--brand-green))" }}
                >
                  {s.k}
                </span>
                <h3 className="mb-2 font-display text-2xl font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};