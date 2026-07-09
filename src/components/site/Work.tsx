import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useProjects } from "@/hooks/use-content";

export const Work = () => {
  const { data: projects } = useProjects();
  const featured = (projects ?? []).slice(0, 4);
  const [lead, ...rest] = featured;

  return (
    <section id="work" className="hairline border-t border-border py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40 pointer-events-none" />
      <div className="container-x relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="eyebrow mb-6">Selected Work</span>
            <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight leading-[1] max-w-2xl text-balance">
              Things I've shipped lately.
            </h2>
          </div>
          <Link
            to="/work"
            className="link-arrow font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground"
          >
            All projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {lead && (
          <article className="reveal group grid lg:grid-cols-12 gap-6 lg:gap-10 mb-12 rounded-sm border border-border overflow-hidden bg-card hover:border-accent/60 transition-colors">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden">
              {lead.coverImage ? (
                <img
                  src={lead.coverImage}
                  alt={lead.client}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 bg-secondary" />
              )}
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-background/90 backdrop-blur px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-foreground rounded-sm">
                <span className="h-1 w-1 rounded-full bg-accent" /> Featured
              </span>
            </div>
            <div className="lg:col-span-5 p-6 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  {lead.year} · {lead.industry}
                </div>
                <div className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-3">
                  {lead.client}
                </div>
                <p className="text-muted-foreground leading-relaxed">{lead.title}</p>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-border">
                <span className="font-mono text-xs text-accent">{lead.metric}</span>
                <div className="flex flex-wrap items-center gap-3">
                  <Link to={`/work/${lead.slug}`} className="link-arrow font-mono text-xs uppercase tracking-wider">
                    Case study <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  {lead.projectUrl && (
                    <a
                      href={lead.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="link-arrow font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground"
                    >
                      Visit project <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {rest.map((p) => (
            <article
              key={p.slug}
              className="reveal group rounded-sm border border-border overflow-hidden bg-card hover:border-accent/60 transition-colors flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {p.coverImage ? (
                  <img
                    src={p.coverImage}
                    alt={p.client}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-secondary" />
                )}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                  {p.year} · {p.industry}
                </div>
                <div className="font-display text-lg font-semibold tracking-tight mb-2">
                  {p.client}
                </div>
                <p className="text-sm text-muted-foreground leading-snug line-clamp-2 flex-1">
                  {p.title}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
                  <span className="font-mono text-[10px] text-accent">{p.metric}</span>
                  <div className="flex items-center gap-3">
                    <Link to={`/work/${p.slug}`} className="link-arrow font-mono text-[10px] uppercase tracking-wider">
                      Case study <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    {p.projectUrl && (
                      <a
                        href={p.projectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="link-arrow font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
                      >
                        Visit <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
