import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { useSiteSetting } from "@/hooks/use-content";
import { Sticker } from "@/components/site/Decor";

type HeroCopy = {
  eyebrow?: string;
  greeting?: string;
  name_top?: string;
  name_bottom?: string;
  subtitle?: string;
  cta_primary?: string;
  cta_secondary?: string;
  resume_url?: string;
  availability?: string;
  portrait_url?: string;
};

type SocialCopy = { github?: string; linkedin?: string };

export const Hero = () => {
  const { data: hero } = useSiteSetting<HeroCopy>("hero");
  const { data: social } = useSiteSetting<SocialCopy>("social");

  return (
    <section
      id="top"
      className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden surface-mesh"
    >
      <div className="absolute inset-0 bg-grid bg-grid-fade animate-grid-drift pointer-events-none" />
      <div className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full opacity-[0.07] orbit-ring blur-[2px] animate-spin-slow pointer-events-none" />

      <div className="container-x relative">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="font-mono text-sm text-accent mb-3 animate-fade">
              {hero?.greeting ?? "// zvirisei, world"}
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[0.95] font-semibold text-balance animate-rise">
              {hero?.name_top ?? "Tinashe Marufu"}
              <br />
              <span className="relative inline-block">
                <span className="text-muted-foreground">
                  {hero?.name_bottom ?? "builds software."}
                </span>
                <span className="absolute -bottom-2 left-0 h-px w-full overflow-hidden">
                  <span className="block h-full w-1/3 bg-accent animate-sweep" />
                </span>
              </span>
            </h1>

            <p
              className="mt-8 max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed animate-rise"
              style={{ animationDelay: "120ms" }}
            >
              {hero?.subtitle ??
                "Freelance software engineer shipping production web, mobile, and AI systems. I work solo, ship fast, and leave a codebase your team will actually enjoy."}
            </p>

            <div
              className="mt-10 flex flex-col sm:flex-row gap-3 animate-rise"
              style={{ animationDelay: "200ms" }}
            >
              <Link to="/#contact" className="btn-orange group">
                {hero?.cta_primary ?? "Start a project"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              {hero?.resume_url && (
                <a href={hero.resume_url} target="_blank" rel="noreferrer" className="btn-green">
                  <Download className="h-4 w-4" />
                  {hero?.cta_secondary ?? "Download CV"}
                </a>
              )}
            </div>

            <div
              className="mt-10 flex flex-wrap items-center gap-5 font-mono text-xs text-muted-foreground animate-fade"
              style={{ animationDelay: "320ms" }}
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse-dot" />
                {(hero?.availability ?? "ACCEPTING 1 PROJECT · NEXT QUARTER").toUpperCase()}
              </div>
              <span className="hidden sm:block">REMOTE · GLOBAL</span>
              {social?.github && (
                <a href={social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
              )}
              {social?.linkedin && (
                <a href={social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
                  <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="relative mx-auto w-full max-w-[360px] animate-rise lg:ml-auto lg:max-w-[380px]"
              style={{ animationDelay: "240ms" }}
            >
              <Sticker emoji="☕" label="Fueled by coffee" className="absolute -top-5 -left-4 z-10" />
              <Sticker emoji="🚀" label="Ships Fridays" variant="green" className="absolute -bottom-6 -left-6 z-10" />
              {/* Editor / terminal window */}
              <div className="relative rounded-sm border border-border bg-card shadow-[var(--shadow-elev)] overflow-hidden">
                <div className="flex items-center justify-between px-4 h-9 border-b border-border bg-secondary/40">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: "hsl(var(--brand-orange))" }} />
                    <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: "hsl(var(--brand-green))" }} />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    ~/tinashe — zsh
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">⌘K</span>
                </div>

                {hero?.portrait_url && (
                  <div className="relative">
                    <img
                      src={hero.portrait_url}
                      alt="Tinashe Marufu"
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="block h-auto w-full object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  </div>
                )}

                <div className="p-5 font-mono text-xs leading-relaxed border-t border-border bg-[hsl(var(--code-bg))]">
                  <div className="text-muted-foreground">$ whoami</div>
                  <div className="text-foreground">tinashe — fullstack engineer</div>
                  <div className="text-muted-foreground mt-2">$ cat stack.txt</div>
                  <div className="text-foreground">react · next · node · laravel · postgres</div>
                  <div className="text-muted-foreground mt-2">$ status</div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full animate-pulse-dot" style={{ background: "hsl(var(--brand-green))" }} />
                    <span className="text-foreground">online · Harare · UTC+2</span>
                    <span className="animate-blink text-accent">▌</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 h-12 w-3" style={{ background: "hsl(var(--brand-orange))" }} />
              <div className="absolute -bottom-3 right-1 h-12 w-3" style={{ background: "hsl(var(--brand-green))" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
