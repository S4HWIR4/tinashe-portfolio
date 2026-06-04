import { useProcessSteps } from "@/hooks/use-content";

export const Process = () => {
  const { data } = useProcessSteps();
  const steps = data ?? [];

  return (
    <section id="process" className="hairline border-t border-border py-24 md:py-32">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <span className="eyebrow mb-6">Process</span>
            <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight leading-[1] text-balance">
              How I run
              <br />
              a project.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-sm">
              Roughly eight weeks, from first call to deployed product.
              You stay in the loop on Slack, Loom, and a shared board.
            </p>
            <div className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "hsl(var(--brand-green))" }} />
              {steps.length} phases · ~8 weeks
            </div>
          </div>

          <ol className="lg:col-span-8 relative">
            <span className="absolute left-[11px] top-2 bottom-2 w-px bg-border" aria-hidden />
            {steps.map((s, i) => (
              <li key={s.id} className="reveal relative pl-12 pb-12 last:pb-0">
                <span className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background font-mono text-[10px] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-3">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {s.week}
                  </span>
                </div>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl">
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
