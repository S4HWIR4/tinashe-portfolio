import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { CTA } from "@/components/site/CTA";
import { Process } from "@/components/site/Process";
import { PricingSelector } from "@/components/site/PricingSelector";
import { useReveal } from "@/hooks/use-reveal";
import { usePackages, useServiceAreas } from "@/hooks/use-content";
import { useVisitTracker } from "@/hooks/use-visit-tracker";

const ServicesPage = () => {
  const ref = useReveal<HTMLDivElement>();
  const { data: packages } = usePackages();
  const { data: serviceAreas } = useServiceAreas();
  useVisitTracker();

  useEffect(() => {
    document.title = "Services & Pricing — Tinashe Marufu";
    const meta = document.querySelector('meta[name="description"]');
    const desc = "Engagement models with Tinashe Marufu: Sprint, Build, Scale, and Audit — fixed fees, senior delivery.";
    if (meta) meta.setAttribute("content", desc);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main ref={ref}>
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden surface-mesh">
          <div className="absolute inset-0 bg-grid bg-grid-fade animate-grid-drift pointer-events-none" />
          <div className="container-x relative">
            <span className="eyebrow mb-6 animate-fade">Services & Pricing</span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[0.95] max-w-4xl text-balance animate-rise">
              Ways to work
              <br />
              <span className="text-muted-foreground">with me.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed animate-rise" style={{ animationDelay: "120ms" }}>
              Fixed scopes, transparent pricing, one engineer start to finish.
              Pick the package that matches your stage — or send me a message
              and I'll suggest one.
            </p>
          </div>
        </section>

        <section className="hairline border-t border-border py-20 md:py-24">
          <div className="container-x">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-sm overflow-hidden">
              {(packages ?? []).map((pkg) => (
                <div
                  key={pkg.slug}
                  className={`reveal relative p-8 flex flex-col bg-background transition-colors ${
                    pkg.highlight ? "lg:-my-4 lg:-mx-px lg:z-10 bg-foreground text-background ring-1 ring-foreground" : ""
                  }`}
                >
                  {pkg.highlight && (
                    <div className="absolute -top-3 left-8 inline-flex items-center gap-1.5 px-2 py-1 rounded-sm bg-accent text-accent-foreground font-mono text-[10px] uppercase tracking-widest">
                      <span className="h-1 w-1 rounded-full bg-current animate-pulse-dot" />
                      Most picked
                    </div>
                  )}

                  <div className={`font-mono text-[10px] uppercase tracking-widest mb-6 ${pkg.highlight ? "text-background/60" : "text-muted-foreground"}`}>
                    Package · {pkg.slug}
                  </div>

                  <h3 className="font-display text-3xl font-semibold tracking-tight">{pkg.name}</h3>
                  <p className={`mt-2 text-sm ${pkg.highlight ? "text-background/70" : "text-muted-foreground"}`}>
                    {pkg.tagline}
                  </p>

                  <div className="mt-8">
                    <div className="font-display text-4xl font-semibold tracking-tight">{pkg.price}</div>
                    <div className={`font-mono text-[10px] uppercase tracking-widest mt-1 ${pkg.highlight ? "text-background/60" : "text-muted-foreground"}`}>
                      {pkg.cadence} · {pkg.duration}
                    </div>
                  </div>

                  <p className={`mt-6 text-sm leading-relaxed ${pkg.highlight ? "text-background/80" : "text-muted-foreground"}`}>
                    {pkg.best_for}
                  </p>

                  <ul className={`mt-6 space-y-2.5 text-sm flex-1 border-t pt-6 ${pkg.highlight ? "border-background/20" : "border-border"}`}>
                    {(pkg.features ?? []).map((f) => (
                      <li key={f} className="flex gap-2.5 items-start">
                        <Check className={`h-4 w-4 mt-0.5 shrink-0 ${pkg.highlight ? "text-accent" : "text-foreground"}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/#contact"
                    className={`mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-sm px-4 font-mono text-xs uppercase tracking-wider transition-all hover:-translate-y-0.5 ${
                      pkg.highlight
                        ? "bg-background text-foreground hover:bg-background/90"
                        : "bg-foreground text-background hover:bg-foreground/90"
                    }`}
                  >
                    Choose {pkg.name} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>

            <p className="mt-8 text-center font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Every engagement includes full code, IP, infrastructure and docs handover.
            </p>
          </div>
        </section>

        <PricingSelector />

        <section className="hairline border-t border-border py-20 md:py-28">
          <div className="container-x">
            <div className="grid lg:grid-cols-12 gap-10 mb-16">
              <div className="lg:col-span-5">
                <span className="eyebrow mb-6">What I do</span>
                <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight leading-[1] text-balance">
                  Focused areas,
                  <br />
                  one engineer.
                </h2>
              </div>
              <p className="lg:col-span-6 lg:col-start-7 self-end text-lg text-muted-foreground leading-relaxed">
                Most projects span more than one of these. You get a single
                point of contact across design, build, and deploy — no
                coordinating across vendors.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-px bg-border border border-border rounded-sm overflow-hidden">
              {(serviceAreas ?? []).map((s) => (
                <div key={s.id} className="reveal bg-background p-8 md:p-10 hover:bg-secondary/30 transition-colors">
                  <h3 className="font-display text-2xl font-semibold tracking-tight mb-3">{s.name}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{s.description}</p>
                  <ul className="space-y-2 pt-6 border-t border-border">
                    {(s.outcomes ?? []).map((o) => (
                      <li key={o} className="flex gap-2.5 items-start text-sm">
                        <Check className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Process />

        <CTA source="services" />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
