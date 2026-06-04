import { useSkills } from "@/hooks/use-content";
import { useSiteSetting } from "@/hooks/use-content";

type Group = { label: string; items: string[] };
const FALLBACK_GROUPS: Group[] = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Laravel", "PHP", "Python", "REST & GraphQL"],
  },
  {
    label: "Data & Cloud",
    items: ["PostgreSQL", "Supabase", "Redis", "Vercel", "AWS"],
  },
  {
    label: "Tooling",
    items: ["Figma", "Git / GitHub", "Docker", "Vitest", "Sentry"],
  },
];

export const TechStack = () => {
  const { data: skills } = useSkills();
  const { data: stackCopy } = useSiteSetting<{ groups?: Group[] }>("tech_stack");
  const GROUPS = stackCopy?.groups?.length ? stackCopy.groups : FALLBACK_GROUPS;
  const cmsNames = (skills ?? []).map((s) => (s.name as string) ?? "").filter(Boolean);

  return (
    <section className="hairline border-t border-border py-20 md:py-24 relative overflow-hidden">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-5">
            <span className="eyebrow mb-6">Stack</span>
            <h2 className="mt-6 font-display text-3xl md:text-4xl font-semibold tracking-tight leading-[1.05] text-balance">
              The tools I reach
              <br />
              for most often.
            </h2>
          </div>
          <p className="lg:col-span-6 lg:col-start-7 self-end text-muted-foreground leading-relaxed">
            I'm language-agnostic — but these are the stacks I've shipped
            with for real, in production, under deadlines.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-sm overflow-hidden">
          {GROUPS.map((g) => (
            <div key={g.label} className="bg-background p-6 md:p-7">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  {g.label}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {String(g.items.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="space-y-2">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="font-mono text-sm text-foreground/90 flex items-center gap-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-muted-foreground/60" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {cmsNames.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mr-2">
              also fluent in
            </span>
            {cmsNames.map((n) => (
              <span
                key={n}
                className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 border border-border rounded-sm text-muted-foreground"
              >
                {n}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};