import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Sliders } from "lucide-react";
import { usePackages, useServiceAreas } from "@/hooks/use-content";

type Package = {
  slug: string;
  name: string;
  tagline: string | null;
  price: string | null;
  cadence: string | null;
  features: string[] | null;
};

type Scope = "small" | "medium" | "large";
type Timeline = "standard" | "fast";

const SCOPE_OPTIONS: { value: Scope; label: string; hint: string; multiplier: number; weeks: [number, number] }[] = [
  { value: "small", label: "Focused", hint: "1 surface · 1 user type", multiplier: 1, weeks: [2, 4] },
  { value: "medium", label: "Standard", hint: "Multi-surface product", multiplier: 1.6, weeks: [6, 10] },
  { value: "large", label: "Ambitious", hint: "Platform · multi-team", multiplier: 2.4, weeks: [10, 16] },
];

const TIMELINE_OPTIONS: { value: Timeline; label: string; hint: string; rush: number; weekDelta: number }[] = [
  { value: "standard", label: "Standard", hint: "Best value", rush: 1, weekDelta: 0 },
  { value: "fast", label: "Fast-track", hint: "Parallel pods", rush: 1.25, weekDelta: -2 },
];

// Parse "$24k", "from $85k", "from $32k" into a base number (in thousands)
const parsePrice = (price: string): number => {
  const match = price.match(/\$(\d+(?:\.\d+)?)k/i);
  return match ? parseFloat(match[1]) : 0;
};

const formatMoney = (k: number): string => {
  if (k >= 1000) return `$${(k / 1000).toFixed(1)}M`;
  return `$${Math.round(k)}k`;
};

export const PricingSelector = () => {
  const { data: packagesData } = usePackages();
  const { data: serviceAreasData } = useServiceAreas();
  const PACKAGES: Package[] = (packagesData ?? []) as unknown as Package[];
  const SERVICE_AREAS = ((serviceAreasData ?? []) as { name: string }[]);

  const [selectedSlug, setSelectedSlug] = useState<string>("build");
  const [areas, setAreas] = useState<string[]>([]);
  const [scope, setScope] = useState<Scope>("medium");
  const [timeline, setTimeline] = useState<Timeline>("standard");
  const [autoRecommend, setAutoRecommend] = useState(true);

  const recommended = useMemo(() => {
    if (PACKAGES.length === 0) return undefined;
    const find = (slug: string) => PACKAGES.find((p) => p.slug === slug);
    if (scope === "large" || areas.length >= 3) return find("scale") ?? PACKAGES[0];
    if (scope === "medium" || areas.length === 2) return find("build") ?? PACKAGES[0];
    if (areas.length === 0) return find("audit") ?? PACKAGES[0];
    return find("sprint") ?? PACKAGES[0];
  }, [areas, scope, PACKAGES]);
  const activeSlug = autoRecommend ? (recommended?.slug ?? "") : selectedSlug;
  const pkg = useMemo(
    () => PACKAGES.find((p) => p.slug === activeSlug) ?? PACKAGES[0],
    [activeSlug, PACKAGES],
  );

  const scopeMeta = SCOPE_OPTIONS.find((s) => s.value === scope)!;
  const timelineMeta = TIMELINE_OPTIONS.find((t) => t.value === timeline)!;

  const { totalLow, totalHigh, weekLow, weekHigh, isMonthly } = useMemo(() => {
    if (!pkg) return { totalLow: 0, totalHigh: 0, weekLow: 2, weekHigh: 4, isMonthly: false };
    const base = parsePrice(pkg.price ?? "");
    const areaUplift = 1 + Math.max(0, areas.length - 1) * 0.18;
    const isMonthly = (pkg.cadence ?? "").includes("month");

    if (isMonthly) {
      const monthly = base * scopeMeta.multiplier * areaUplift;
      return {
        totalLow: monthly,
        totalHigh: monthly * 1.35,
        weekLow: 4,
        weekHigh: 12,
        isMonthly: true,
      };
    }

    const total = base * scopeMeta.multiplier * areaUplift * timelineMeta.rush;
    const [wLow, wHigh] = scopeMeta.weeks;
    return {
      totalLow: total,
      totalHigh: total * 1.2,
      weekLow: Math.max(2, wLow + timelineMeta.weekDelta),
      weekHigh: Math.max(3, wHigh + timelineMeta.weekDelta),
      isMonthly: false,
    };
  }, [pkg, areas, scopeMeta, timelineMeta]);

  const toggleArea = (name: string) => {
    setAreas((prev) => (prev.includes(name) ? prev.filter((a) => a !== name) : [...prev, name]));
  };

  if (!pkg) return null;

  return (
    <section id="selector" className="hairline border-t border-border py-20 md:py-28">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-5">
            <span className="eyebrow mb-6 inline-flex items-center gap-2">
              <Sliders className="h-3 w-3" /> Configure
            </span>
            <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight leading-[1] text-balance">
              Build your
              <br />
              engagement.
            </h2>
          </div>
          <p className="lg:col-span-6 lg:col-start-7 self-end text-lg text-muted-foreground leading-relaxed">
            Pick scope, capabilities, and timeline. We'll recommend the right package
            and give you an honest cost and duration range — no email gate.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-px bg-border border border-border rounded-sm overflow-hidden">
          {/* Controls */}
          <div className="lg:col-span-7 bg-background p-8 md:p-10 space-y-10">
            {/* Scope */}
            <Control label="Project scope" hint="How big is the surface area?">
              <div className="grid grid-cols-3 gap-2">
                {SCOPE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setScope(opt.value)}
                    className={`text-left p-4 rounded-sm border transition-all ${
                      scope === opt.value
                        ? "border-foreground bg-foreground text-background"
                        : "border-border hover:border-foreground/40 bg-background"
                    }`}
                  >
                    <div className="font-display text-base font-semibold tracking-tight">{opt.label}</div>
                    <div
                      className={`mt-1 font-mono text-[10px] uppercase tracking-wider ${
                        scope === opt.value ? "text-background/60" : "text-muted-foreground"
                      }`}
                    >
                      {opt.hint}
                    </div>
                  </button>
                ))}
              </div>
            </Control>

            {/* Capabilities */}
            <Control label="Capabilities needed" hint="Pick all that apply">
              <div className="flex flex-wrap gap-2">
                {SERVICE_AREAS.map((s) => {
                  const active = areas.includes(s.name);
                  return (
                    <button
                      key={s.name}
                      onClick={() => toggleArea(s.name)}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-sm border font-mono text-[11px] uppercase tracking-wider transition-all ${
                        active
                          ? "border-foreground bg-foreground text-background"
                          : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          active ? "bg-accent" : "bg-muted-foreground/40"
                        }`}
                      />
                      {s.name}
                    </button>
                  );
                })}
              </div>
            </Control>

            {/* Timeline */}
            <Control label="Timeline preference" hint="Standard or fast-track">
              <div className="grid grid-cols-2 gap-2">
                {TIMELINE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setTimeline(opt.value)}
                    disabled={isMonthly}
                    className={`text-left p-4 rounded-sm border transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                      timeline === opt.value && !isMonthly
                        ? "border-foreground bg-foreground text-background"
                        : "border-border hover:border-foreground/40 bg-background"
                    }`}
                  >
                    <div className="font-display text-base font-semibold tracking-tight">{opt.label}</div>
                    <div
                      className={`mt-1 font-mono text-[10px] uppercase tracking-wider ${
                        timeline === opt.value && !isMonthly ? "text-background/60" : "text-muted-foreground"
                      }`}
                    >
                      {opt.hint}
                    </div>
                  </button>
                ))}
              </div>
              {isMonthly && (
                <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Timeline N/A for ongoing engagements
                </p>
              )}
            </Control>

            {/* Package picker */}
            <Control
              label="Engagement model"
              hint={
                autoRecommend
                  ? `Auto-recommended: ${recommended.name}`
                  : "Manual selection"
              }
            >
              <div className="flex items-center gap-2 mb-3">
                <button
                  onClick={() => setAutoRecommend(true)}
                  className={`px-3 py-1.5 rounded-sm font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                    autoRecommend
                      ? "bg-foreground text-background border-foreground"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Recommend for me
                </button>
                <button
                  onClick={() => {
                    setAutoRecommend(false);
                    setSelectedSlug(activeSlug);
                  }}
                  className={`px-3 py-1.5 rounded-sm font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                    !autoRecommend
                      ? "bg-foreground text-background border-foreground"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  I'll pick
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {PACKAGES.map((p) => {
                  const isActive = activeSlug === p.slug;
                  const isRec = recommended?.slug === p.slug;
                  return (
                    <button
                      key={p.slug}
                      onClick={() => {
                        setAutoRecommend(false);
                        setSelectedSlug(p.slug);
                      }}
                      className={`relative text-left p-4 rounded-sm border transition-all ${
                        isActive
                          ? "border-foreground bg-foreground text-background"
                          : "border-border hover:border-foreground/40 bg-background"
                      }`}
                    >
                      {isRec && !isActive && (
                        <span className="absolute -top-2 left-2 px-1.5 py-0.5 rounded-sm bg-accent text-accent-foreground font-mono text-[9px] uppercase tracking-widest">
                          Pick
                        </span>
                      )}
                      <div className="font-display text-sm font-semibold tracking-tight">{p.name}</div>
                      <div
                        className={`mt-0.5 font-mono text-[10px] uppercase tracking-wider ${
                          isActive ? "text-background/60" : "text-muted-foreground"
                        }`}
                      >
                        {p.price}
                      </div>
                    </button>
                  );
                })}
              </div>
            </Control>
          </div>

          {/* Summary */}
          <div className="lg:col-span-5 bg-foreground text-background p-8 md:p-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-[0.04] pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-background/60">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
                Live estimate
              </div>

              <div className="mt-6">
                <div className="font-mono text-[10px] uppercase tracking-widest text-background/60">
                  Recommended engagement
                </div>
                <div className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight">
                  {pkg.name}
                </div>
                <div className="mt-1 text-sm text-background/70">{pkg.tagline}</div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-px bg-background/10 border border-background/10 rounded-sm overflow-hidden">
                <div className="bg-foreground p-5">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-background/60">
                    Total {isMonthly ? "monthly" : "investment"}
                  </div>
                  <div className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-tight">
                    {formatMoney(totalLow)} – {formatMoney(totalHigh)}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-background/50">
                    {isMonthly ? "per month · ongoing" : "fixed range · all-in"}
                  </div>
                </div>
                <div className="bg-foreground p-5">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-background/60">
                    Timeline
                  </div>
                  <div className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-tight">
                    {weekLow}–{weekHigh}
                    <span className="text-base text-background/60 font-normal ml-1">wks</span>
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-background/50">
                    {isMonthly ? "min commitment 3 mo" : `${timelineMeta.label.toLowerCase()} cadence`}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-background/15 space-y-2.5">
                <SummaryRow k="Scope" v={scopeMeta.label} />
                <SummaryRow
                  k="Capabilities"
                  v={areas.length === 0 ? "—" : `${areas.length} selected`}
                />
                <SummaryRow k="Timeline" v={isMonthly ? "Ongoing" : timelineMeta.label} />
              </div>

              <ul className="mt-6 space-y-2 text-sm">
                {(pkg.features ?? []).slice(0, 4).map((f) => (
                  <li key={f} className="flex gap-2.5 items-start text-background/85">
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/#contact"
                className="mt-8 inline-flex w-full h-12 items-center justify-center gap-2 rounded-sm px-4 font-mono text-xs uppercase tracking-wider bg-background text-foreground hover:bg-background/90 transition-all hover:-translate-y-0.5"
              >
                Start with {pkg.name} <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-wider text-background/50">
                Estimate · final scope confirmed in discovery
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Control = ({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) => (
  <div>
    <div className="flex items-baseline justify-between mb-3">
      <div className="font-mono text-[11px] uppercase tracking-widest text-foreground">{label}</div>
      {hint && (
        <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {hint}
        </div>
      )}
    </div>
    {children}
  </div>
);

const SummaryRow = ({ k, v }: { k: string; v: string }) => (
  <div className="flex items-baseline justify-between text-sm">
    <span className="font-mono text-[10px] uppercase tracking-widest text-background/50">{k}</span>
    <span className="text-background/90">{v}</span>
  </div>
);
