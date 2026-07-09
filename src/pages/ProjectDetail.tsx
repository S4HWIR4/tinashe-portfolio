import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check, Loader2 } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { CTA } from "@/components/site/CTA";
import { useProject, useProjects } from "@/hooks/use-content";
import { useReveal } from "@/hooks/use-reveal";
import { useVisitTracker } from "@/hooks/use-visit-tracker";
import { useSEO } from "@/hooks/use-seo";

type Metric = { label: string; value: string };

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: project, isLoading } = useProject(slug);
  const { data: allProjects } = useProjects();
  const ref = useReveal<HTMLDivElement>();
  useVisitTracker();

  useSEO(
    project
      ? {
          title: `${project.client} — Case Study · Tinashe Marufu`,
          description:
            project.summary ??
            project.tagline ??
            `${project.client} case study by Tinashe Marufu.`,
          path: `/work/${project.slug}`,
          image: project.coverImage ?? "/og-image.jpg",
          imageAlt: `${project.client} case study cover`,
          type: "article",
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${project.client} — ${project.title}`,
            description:
              project.summary ??
              project.tagline ??
              `${project.client} case study by Tinashe Marufu.`,
            image: project.coverImage
              ? new URL(project.coverImage, window.location.origin).toString()
              : "https://tinashe.co.zw/og-image.jpg",
            dateModified: project.updatedAt,
            author: {
              "@type": "Person",
              name: "Tinashe Marufu",
              url: "https://tinashe.co.zw/",
            },
            publisher: {
              "@type": "Person",
              name: "Tinashe Marufu",
            },
            mainEntityOfPage: `https://tinashe.co.zw/work/${project.slug}`,
            keywords: [...(project.stack ?? []), ...(project.services ?? [])],
          },
        }
      : {
          title: "Case Study — Tinashe Marufu",
          description: "Case study by Tinashe Marufu.",
          path: slug ? `/work/${slug}` : "/work",
        }
  );

  useEffect(() => {
    if (!project) return;
    window.scrollTo(0, 0);
  }, [project]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }
  if (!project) return <Navigate to="/work" replace />;

  const metrics = (project.metrics as unknown as Metric[]) ?? [];
  const next = project.nextSlug
    ? (allProjects ?? []).find((p) => p.slug === project.nextSlug)
    : undefined;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main ref={ref}>
        <section className="relative pt-32 pb-16 md:pt-40 overflow-hidden surface-mesh">
          <div className="absolute inset-0 bg-grid bg-grid-fade animate-grid-drift pointer-events-none" />
          <div className="container-x relative">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors mb-12 animate-fade"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All case studies
            </Link>

            <div className="flex items-center gap-3 mb-6 animate-fade">
              <span className="ticker">{project.industry}</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                · {project.year} · {project.duration}
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[0.95] text-balance max-w-5xl animate-rise">
              {project.client}
            </h1>
            <p className="mt-6 font-display text-2xl md:text-3xl text-muted-foreground tracking-tight leading-tight max-w-3xl animate-rise" style={{ animationDelay: "120ms" }}>
              {project.tagline}
            </p>
            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-sm border border-border bg-background/80 px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground backdrop-blur transition-colors hover:border-accent hover:text-accent animate-rise"
                style={{ animationDelay: "180ms" }}
              >
                Visit live project <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </section>

        {metrics.length > 0 && (
          <section className="hairline border-t border-border">
            <div className="container-x">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border -mx-px">
                {metrics.map((m) => (
                  <div key={m.label} className="reveal bg-background p-8">
                    <div className="font-display text-3xl md:text-5xl font-semibold tracking-tight">
                      {m.value}
                    </div>
                    <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="hairline border-t border-border py-20 md:py-28">
          <div className="container-x grid lg:grid-cols-12 gap-12">
            <aside className="lg:col-span-3 space-y-8">
              <div className="reveal">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Team</div>
                <div className="text-sm">{project.team}</div>
              </div>
              <div className="reveal">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Duration</div>
                <div className="text-sm">{project.duration}</div>
              </div>
              {project.projectUrl && (
                <div className="reveal">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Project link</div>
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-arrow text-sm font-medium"
                  >
                    Open live project <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
              <div className="reveal">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Services</div>
                <ul className="space-y-1.5">
                  {(project.services ?? []).map((s) => <li key={s} className="text-sm">{s}</li>)}
                </ul>
              </div>
              <div className="reveal">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Stack</div>
                <div className="flex flex-wrap gap-1.5">
                  {(project.stack ?? []).map((t) => (
                    <span key={t} className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 border border-border rounded-sm text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            <article className="lg:col-span-8 lg:col-start-5 space-y-16">
              {project.summary && (
                <div className="reveal">
                  <span className="eyebrow mb-4">Summary</span>
                  <p className="mt-4 font-display text-2xl md:text-3xl leading-tight tracking-tight text-balance">
                    {project.summary}
                  </p>
                </div>
              )}
              {project.challenge && (
                <div className="reveal">
                  <span className="eyebrow mb-4">The challenge</span>
                  <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{project.challenge}</p>
                </div>
              )}
              {(project.approach ?? []).length > 0 && (
                <div className="reveal">
                  <span className="eyebrow mb-4">Approach</span>
                  <ul className="mt-6 space-y-4">
                    {(project.approach ?? []).map((step, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="font-mono text-xs text-muted-foreground mt-1.5 shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-base md:text-lg leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {project.outcome && (
                <div className="reveal">
                  <span className="eyebrow mb-4">Outcome</span>
                  <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{project.outcome}</p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {metrics.map((m) => (
                      <span key={m.label} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border border-border font-mono text-xs">
                        <Check className="h-3 w-3 text-accent" />
                        {m.label}: <strong className="font-semibold">{m.value}</strong>
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {project.quoteText && (
                <figure className="reveal border-l-2 border-accent pl-6 md:pl-8 py-2">
                  <blockquote className="font-display text-2xl md:text-3xl leading-tight tracking-tight text-balance">
                    "{project.quoteText}"
                  </blockquote>
                  {(project.quoteAuthor || project.quoteRole) && (
                    <figcaption className="mt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {project.quoteAuthor}{project.quoteRole ? ` — ${project.quoteRole}` : ""}
                    </figcaption>
                  )}
                </figure>
              )}
            </article>
          </div>
        </section>

        {next && (
          <section className="hairline border-t border-border py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid bg-grid-fade opacity-50 pointer-events-none" />
            <div className="container-x relative">
              <Link to={`/work/${next.slug}`} className="group flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Next case study</span>
                  <h3 className="mt-3 font-display text-4xl md:text-6xl font-semibold tracking-tight leading-[0.95] text-balance group-hover:text-accent transition-colors">
                    {next.client}
                  </h3>
                  <p className="mt-4 text-muted-foreground max-w-xl">{next.title}</p>
                </div>
                <ArrowUpRight className="h-10 w-10 text-muted-foreground group-hover:text-foreground group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            </div>
          </section>
        )}

        <CTA source={`project:${project.slug}`} />
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;
