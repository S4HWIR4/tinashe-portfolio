import { Code2, Boxes, Cloud, Sparkles, LineChart, ShieldCheck, type LucideIcon } from "lucide-react";
import { useServiceAreas } from "@/hooks/use-content";

const ICONS: LucideIcon[] = [Code2, Sparkles, Cloud, Boxes, LineChart, ShieldCheck];

export const Services = () => {
  const { data } = useServiceAreas();
  const services = data ?? [];
  if (services.length === 0) return null;

  return (
    <section id="services" className="hairline border-t border-border py-24 md:py-32">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-4">
            <span className="eyebrow mb-6">Capabilities</span>
            <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight leading-[1] text-balance">
              What I build,
              <br />
              end to end,
              <br />
              by myself.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 self-end">
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              No agency overhead, no junior devs. You work directly with me
              from first call to final deploy — fewer handoffs, faster shipping,
              honest scope.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 border border-border rounded-sm overflow-hidden bg-background">
          {services.map((s, i) => {
            const Icon = ICONS[i % ICONS.length];
            const tags = (s.outcomes as string[] | null) ?? [];
            return (
              <div
                key={s.id as string}
                className={`reveal p-8 group hover:bg-secondary/40 transition-colors relative
                  border-border
                  ${i % 3 !== 2 ? "lg:border-r" : ""}
                  ${i % 2 === 0 ? "md:border-r lg:border-r" : ""}
                  ${i < services.length - (services.length % 3 || 3) ? "lg:border-b" : ""}
                  ${i < services.length - (services.length % 2 || 2) ? "md:border-b" : ""}
                  border-b last:border-b-0`}
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <Icon className="h-5 w-5 text-foreground" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 tracking-tight">
                  {s.name as string}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {s.description as string}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {tags.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 border border-border rounded-sm text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
