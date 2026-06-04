import { useSiteSetting } from "@/hooks/use-content";

type StatItem = { value: string; label: string };

const DEFAULTS: StatItem[] = [
  { value: "4+", label: "Years shipping" },
  { value: "20+", label: "Web apps shipped" },
  { value: "60+", label: "Devs trained" },
  { value: "0", label: "Missed deadlines" },
];

export const Stats = () => {
  const { data } = useSiteSetting<{ items?: StatItem[] }>("stats");

  // Merge DB items over defaults by position so partially-filled DB records
  // still show all four slots
  const items: StatItem[] = DEFAULTS.map((def, i) => data?.items?.[i] ?? def);

  return (
    <section className="hairline border-t border-border py-20">
      <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded-sm overflow-hidden">
        {items.map((s) => (
          <div key={s.label} className="reveal bg-background p-8">
            <div className="font-display text-4xl md:text-6xl font-semibold tracking-tight">
              {s.value}
            </div>
            <div className="mt-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
