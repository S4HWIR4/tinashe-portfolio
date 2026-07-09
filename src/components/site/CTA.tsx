import { ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { useSiteSetting } from "@/hooks/use-content";
import { Sticker, CornerStripes } from "@/components/site/Decor";

const CONTACT_IMAGE_BASE = "https://images.pexels.com/photos/7562029/pexels-photo-7562029.jpeg";
const CONTACT_IMAGE_MOBILE = `${CONTACT_IMAGE_BASE}?auto=compress&cs=tinysrgb&w=800`;
const CONTACT_IMAGE_DESKTOP = `${CONTACT_IMAGE_BASE}?auto=compress&cs=tinysrgb&w=1200`;

type CTAProps     = { source?: string; compact?: boolean };
type CtaCopy      = { eyebrow?: string; heading_top?: string; heading_bottom?: string; subtitle?: string };
type ContactCopy  = { email?: string; phone?: string; location?: string };
type SocialCopy   = { github?: string; linkedin?: string };

export const CTA = ({ source = "cta", compact = false }: CTAProps) => {
  const { data: cta }     = useSiteSetting<CtaCopy>("cta");
  const { data: contact } = useSiteSetting<ContactCopy>("contact");
  const { data: social }  = useSiteSetting<SocialCopy>("social");

  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const honeypotRef = useRef<HTMLInputElement>(null);
  const startedAtRef = useRef(Date.now());

  const set = (field: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSend = async () => {
    if (submitting) return;

    // Honeypot — bots fill this, humans don't
    if (honeypotRef.current?.value) return;

    // Validate
    if (!form.email.trim()) {
      toast.error("Email is required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      toast.error("Enter a valid email address.");
      return;
    }
    if (form.message.trim().length < 10) {
      toast.error("Message is too short — tell me a bit more.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim() || null,
          email: form.email.trim(),
          company: form.company.trim() || null,
          message: form.message.trim(),
          source,
          website: honeypotRef.current?.value || "",
          started_at: startedAtRef.current,
        }),
      });

      if (!res.ok) throw new Error(await res.text());

      setSent(true);
      setForm({ name: "", email: "", company: "", message: "" });
      startedAtRef.current = Date.now();
      toast.success("Message sent! I'll reply within one business day.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Try again.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className={`hairline border-t border-border ${compact ? "py-14" : "py-20 md:py-24"} relative overflow-hidden`}
    >
      <div className="absolute inset-0 bg-grid bg-grid-fade pointer-events-none opacity-60" />
      <CornerStripes corner="bl" className="bottom-6 left-6" />

      <div className="container-x relative">
        <div className="grid grid-cols-1 overflow-hidden rounded-sm border border-border lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_480px]">

          {/* Mobile image banner */}
          <div className="lg:hidden relative h-56 w-full">
            <img
              src={CONTACT_IMAGE_MOBILE}
              alt="Get in touch"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/60 pointer-events-none" />
          </div>

          {/* Form column */}
          <div className={`${compact ? "p-6" : "p-6 md:p-8 lg:p-10"} relative`}>
            <Sticker emoji="👋" label="Say hi" variant="green" className="absolute top-6 right-6 hidden md:flex" />

            <span className="eyebrow mb-6">{cta?.eyebrow ?? "Get in touch"}</span>
            <h2 className="mt-5 font-display text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[0.98] text-balance">
              {cta?.heading_top ?? "Got something"}
              <br />
              {cta?.heading_bottom ?? "to build?"}
            </h2>
            <p className="mt-5 text-sm md:text-base text-muted-foreground leading-relaxed">
              {cta?.subtitle ??
                "Tell me what you're working on. I'll reply within one business day with an honest take on whether I'm the right fit — and if I am, a short plan."}
            </p>

            {sent ? (
              <div className="mt-8 flex items-center gap-3 rounded-sm border border-border bg-secondary/40 px-5 py-4">
                <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                <p className="text-sm font-medium">Got it — I'll be in touch within one business day.</p>
              </div>
            ) : (
              <div className="mt-7 grid gap-3 w-full">
                {/* Honeypot */}
                <input
                  ref={honeypotRef}
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
                />

                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Your name (optional)"
                    value={form.name}
                    onChange={set("name")}
                    className="h-11 rounded-sm border border-border bg-background px-4 font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 focus:border-foreground transition"
                  />
                  <input
                    type="text"
                    placeholder="Company (optional)"
                    value={form.company}
                    onChange={set("company")}
                    className="h-11 rounded-sm border border-border bg-background px-4 font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 focus:border-foreground transition"
                  />
                </div>
                <input
                  type="email"
                  placeholder="you@company.com *"
                  value={form.email}
                  onChange={set("email")}
                  className="h-11 rounded-sm border border-border bg-background px-4 font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 focus:border-foreground transition"
                />
                <textarea
                  rows={4}
                  placeholder="Tell me about your project… *"
                  value={form.message}
                  onChange={set("message")}
                  className="rounded-sm border border-border bg-background px-4 py-3 font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 focus:border-foreground transition resize-none"
                />
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={submitting}
                  className="btn-green group disabled:opacity-60 sm:justify-self-start min-w-[160px]"
                >
                  {submitting
                    ? <><Loader2 className="h-4 w-4 animate-spin shrink-0" /> Sending…</>
                    : <>Send message <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></>
                  }
                </button>
              </div>
            )}

            <div className="mt-8 grid sm:grid-cols-3 gap-5 pt-6 border-t border-border">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-1">Email</div>
                <a href={`mailto:${contact?.email ?? "tinashe@mudenga.dev"}`} className="text-sm font-medium hover:text-accent transition-colors">
                  {contact?.email ?? "tinashe@mudenga.dev"}
                </a>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-1">GitHub</div>
                <a href={social?.github ?? "https://github.com"} target="_blank" rel="noreferrer" className="text-sm font-medium hover:text-accent transition-colors">
                  @tinashemarufu
                </a>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-1">LinkedIn</div>
                <a href={social?.linkedin ?? "https://linkedin.com"} target="_blank" rel="noreferrer" className="text-sm font-medium hover:text-accent transition-colors">
                  Connect →
                </a>
              </div>
            </div>
          </div>

          {/* Image column — desktop only */}
          <div className="hidden lg:block relative min-h-[520px]">
            <img
              src={CONTACT_IMAGE_DESKTOP}
              alt="Get in touch"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/20 to-transparent pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
};
