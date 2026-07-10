import { useEffect, useRef, useState } from "react";
import { useTestimonials } from "@/hooks/use-content";

const INTERVAL = 5000;

export const Testimonial = () => {
  const { data } = useTestimonials();
  const all = data ?? [];
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const advance = (next: number) => {
    setVisible(false);
    setTimeout(() => {
      setIndex(next);
      setVisible(true);
    }, 350);
  };

  const startTimer = () => {
    if (all.length <= 1) return;
    timer.current = setInterval(() => {
      setIndex((i) => {
        const next = (i + 1) % all.length;
        advance(next);
        return i; // actual update happens inside advance
      });
    }, INTERVAL);
  };

  useEffect(() => {
    startTimer();
    return () => { if (timer.current) clearInterval(timer.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all.length]);

  if (!all.length) return null;

  const t = all[index];
  const initials = t.author
    .split(" ")
    .map((n: string) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const goTo = (i: number) => {
    if (i === index) return;
    if (timer.current) clearInterval(timer.current);
    advance(i);
    startTimer();
  };

  return (
    <section id="company" className="hairline border-t border-border py-24 md:py-32">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-3">
            <span className="eyebrow">Local references</span>

            {all.length > 1 && (
              <div className="mt-8 flex lg:flex-col gap-2">
                {all.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={`Testimonial ${i + 1}`}
                    className={`h-1 lg:h-px lg:w-full rounded-full transition-all duration-300 ${
                      i === index
                        ? "bg-accent w-8 lg:w-full lg:h-px lg:bg-accent"
                        : "bg-border w-4 lg:w-full hover:bg-muted-foreground"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-9 reveal">
            <div
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(8px)",
                transition: "opacity 0.35s ease, transform 0.35s ease",
              }}
            >
              <blockquote className="font-display text-3xl md:text-5xl leading-[1.1] font-medium tracking-tight text-balance">
                {t.quote}
              </blockquote>
              <div className="mt-10 flex items-center gap-4">
                {t.avatarUrl ? (
                  <img
                    src={t.avatarUrl}
                    alt={t.author}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-foreground flex items-center justify-center font-mono text-background text-sm">
                    {initials}
                  </div>
                )}
                <div>
                  <div className="font-medium">{t.author}</div>
                  <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {[t.role, t.company].filter(Boolean).join(" · ")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
