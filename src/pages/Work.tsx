import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { CTA } from "@/components/site/CTA";
import { useReveal } from "@/hooks/use-reveal";
import { useProjects } from "@/hooks/use-content";
import { useVisitTracker } from "@/hooks/use-visit-tracker";
import { Sticker, CornerStripes } from "@/components/site/Decor";
import { useSEO } from "@/hooks/use-seo";

type Metric = { label: string; value: string };

const Work = () => {
  const ref = useReveal<HTMLDivElement>();
  const { data: projects } = useProjects();
  useVisitTracker();

  const title = "Case Studies — Tinashe Marufu";
  const description =
    "Case studies from Tinashe Marufu: websites, CMS platforms, booking systems, e-learning, and full-stack tools for Zimbabwean organizations.";

  useSEO({
    title,
    description,
    path: "/work",
    image: "/og-image.jpg",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: "https://tinashe.co.zw/work",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: (projects ?? []).map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `https://tinashe.co.zw/work/${project.slug}`,
          name: project.client,
        })),
      },
    },
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main ref={ref}>
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden surface-mesh">
          <div className="absolute inset-0 bg-grid bg-grid-fade animate-grid-drift pointer-events-none" />
          <CornerStripes corner="tr" className="top-24 right-6" />
          <Sticker emoji="🛠️" label="Shipped" className="absolute top-32 right-10 md:right-24" />
          <div className="container-x relative">
            <span className="eyebrow mb-6 animate-fade">Case Studies - 2024-2026</span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[0.95] max-w-4xl text-balance animate-rise">
              Software that <span className="text-muted-foreground">moved a number</span>.
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed animate-rise" style={{ animationDelay: "120ms" }}>
              Every engagement I take on is measured. Below: a selection of
              recent builds with the metric that mattered to the client.
            </p>
          </div>
        </section>

        <section className="hairline border-t border-border py-20 md:py-24">
          <div className="container-x">
            <div className="grid md:grid-cols-2 gap-8">
              {(projects ?? []).map((p) => {
                const metrics = (p.metrics as unknown as Metric[]) ?? [];
                return (
                  <article
                    key={p.slug}
                    className="reveal group bg-card rounded-sm border border-border overflow-hidden hover:border-[hsl(var(--brand-green))] transition-colors flex flex-col"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                      {p.coverImage ? (
                        <img
                          src={p.coverImage}
                          alt={`${p.client} — ${p.title}`}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-secondary to-muted" />
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-card/90 to-transparent" />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-background/90 backdrop-blur px-2 py-1 font-mono text-[10px] uppercase tracking-widest rounded-sm">
                        <span className="h-1 w-1 rounded-full bg-accent" /> {p.industry}
                      </span>
                      <span className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-widest bg-background/90 backdrop-blur px-2 py-1 rounded-sm">
                        {p.year}
                      </span>
                    </div>

                    <div className="p-8 flex flex-col flex-1">
                      <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight leading-tight mb-3 text-balance">
                        {p.client}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed mb-6 max-w-md">
                        {p.title}
                      </p>

                      {metrics.length > 0 && (
                        <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
                          {metrics.slice(0, 3).map((m) => (
                            <div key={m.label}>
                              <div className="font-display text-xl font-semibold">{m.value}</div>
                              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <Link
                            to={`/work/${p.slug}`}
                            className="font-mono text-xs uppercase tracking-wider link-arrow hover:[color:hsl(var(--brand-green))]"
                          >
                            Read case study <ArrowUpRight className="h-4 w-4" />
                          </Link>
                          {p.projectUrl && (
                            <a
                              href={p.projectUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="font-mono text-xs uppercase tracking-wider link-arrow text-muted-foreground hover:text-foreground"
                            >
                              Visit project <ArrowUpRight className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          {p.duration}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Work;
