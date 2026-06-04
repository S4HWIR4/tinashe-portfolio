import { GraduationCap, Award, Briefcase, Sparkles } from "lucide-react";
import {
  useAboutHighlights,
  useCertifications,
  useEducation,
  useExperiences,
  useSiteSetting,
  useSkills,
} from "@/hooks/use-content";
import { Sticker, CornerStripes } from "@/components/site/Decor";

type AboutCopy = {
  eyebrow?: string;
  heading?: string;
  body?: string;
  image_url?: string;
};

export const About = () => {
  const { data: about } = useSiteSetting<AboutCopy>("about");
  const { data: skills } = useSkills();
  const { data: experiences } = useExperiences();
  const { data: education } = useEducation();
  const { data: certifications } = useCertifications();
  const { data: highlights } = useAboutHighlights();

  return (
    <section id="about" className="hairline border-t border-border py-24 md:py-32 bg-paper relative overflow-hidden">
      <CornerStripes corner="tl" className="top-0 left-0" />
      <Sticker emoji="🧠" label="Deep work" className="absolute top-12 right-8 md:right-16 z-10" />
      <Sticker emoji="🌍" label="Harare → World" variant="green" className="absolute bottom-10 left-8 md:left-16 z-10" />
      <div className="container-x relative">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
             <span className="eyebrow mb-6">{about?.eyebrow ?? "About Me"}</span>
            <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-balance">
              {about?.heading ?? "Innovative software engineer crafting cutting-edge solutions."}
            </h2>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
              {about?.body ??
                "I thrive on the challenges that programming presents and enjoy working on projects that push the boundaries of what's possible."}
            </p>

            {(highlights ?? []).length > 0 && (
              <ul className="mt-8 grid grid-cols-2 gap-3">
                {(highlights ?? []).map((h) => (
                  <li
                    key={h.id as string}
                    className="flex items-start gap-2 text-sm font-medium text-[hsl(var(--brand-black))]"
                  >
                    <Sparkles className="h-4 w-4 mt-0.5 text-accent shrink-0" strokeWidth={1.6} />
                    <span>{h.label as string}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {(skills ?? []).length > 0 && (
              <div className="rounded-sm border border-black/10 bg-white p-6 md:p-8 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.25)]">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-black">Skills</h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-black/60">
                    Core stack
                  </span>
                </div>
                <ul className="space-y-4">
                  {(skills ?? []).map((s) => {
                    const pct = Math.max(0, Math.min(100, (s.percent as number) ?? 0));
                    return (
                      <li key={s.id as string}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm font-medium text-black">{s.name as string}</span>
                          <span className="font-mono text-[10px] text-black/60">{pct}%</span>
                        </div>
                        <div className="h-1 w-full bg-black/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-accent transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Experience + Education + Certifications */}
        <div className="grid lg:grid-cols-3 gap-px bg-black border border-black rounded-sm overflow-hidden shadow-[0_20px_60px_-30px_rgba(0,0,0,0.4)]">
          <Column
            icon={Briefcase}
            title="Experience"
            items={(experiences ?? []).map((e) => ({
              id: e.id as string,
              top: e.role as string,
              middle: e.company as string,
              bottom: e.period as string | null,
              body: e.description as string | null,
            }))}
          />
          <Column
            icon={GraduationCap}
            title="Education"
            items={(education ?? []).map((e) => ({
              id: e.id as string,
              top: e.qualification as string,
              middle: e.institution as string,
              bottom: e.period as string | null,
              body: e.description as string | null,
            }))}
          />
          <Column
            icon={Award}
            title="Certifications"
            items={(certifications ?? []).map((c) => ({
              id: c.id as string,
              top: c.title as string,
              middle: c.issuer as string,
              bottom: c.year_range as string | null,
              body: c.status as string | null,
            }))}
          />
        </div>
      </div>
    </section>
  );
};

const Column = ({
  icon: Icon,
  title,
  items,
}: {
  icon: typeof Briefcase;
  title: string;
  items: { id: string; top: string; middle: string; bottom: string | null; body: string | null }[];
}) => (
  <div className="bg-black text-white p-6 md:p-8">
    <div className="flex items-center gap-2 mb-6">
      <Icon className="h-4 w-4 text-accent" strokeWidth={1.6} />
      <h3 className="font-display text-lg font-semibold tracking-tight text-white">{title}</h3>
    </div>
    {items.length === 0 ? (
      <p className="text-sm text-white/60">Nothing here yet.</p>
    ) : (
      <ol className="space-y-5">
        {items.map((it) => (
          <li key={it.id} className="border-l border-white/15 pl-4 relative">
            <span className="absolute -left-1 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
            <div className="font-display text-sm font-semibold tracking-tight text-white">{it.top}</div>
            <div className="text-sm text-white/70">{it.middle}</div>
            {it.bottom && (
              <div className="font-mono text-[10px] uppercase tracking-widest text-accent mt-1">
                {it.bottom}
              </div>
            )}
            {it.body && <p className="text-xs text-white/60 mt-2 leading-relaxed">{it.body}</p>}
          </li>
        ))}
      </ol>
    )}
  </div>
);