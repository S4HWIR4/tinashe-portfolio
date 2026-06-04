import { Link } from "react-router-dom";
import { LogoMark } from "@/components/site/LogoMark";
import { useSiteSetting } from "@/hooks/use-content";

type ContactCopy = { email?: string; phone?: string; location?: string; hours?: string };
type SocialCopy = { github?: string; linkedin?: string; old_portfolio?: string };
type FooterCopy = {
  tagline?: string;
  privacy_url?: string;
  terms_url?: string;
  copyright_name?: string;
};

export const Footer = () => {
  const { data: contact } = useSiteSetting<ContactCopy>("contact");
  const { data: social } = useSiteSetting<SocialCopy>("social");
  const { data: footer } = useSiteSetting<FooterCopy>("footer");
  return (
    <footer className="hairline border-t border-border bg-foreground text-background relative overflow-hidden">
      {/* Subtle accent sweep */}
      <div className="absolute inset-x-0 top-0 h-px overflow-hidden">
        <div className="h-full w-1/3 bg-accent animate-sweep" />
      </div>

      <div className="container-x py-20">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <LogoMark variant="light" />
              <span className="font-display text-lg font-semibold tracking-tight">
                Tinashe Marufu
              </span>
            </Link>
            <p className="font-display text-3xl md:text-4xl font-semibold tracking-tight leading-[1.05] max-w-md text-balance">
              {footer?.tagline ?? "Software engineer crafting cutting-edge solutions."}
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-xs uppercase tracking-wider text-background/50 mb-4">
              Portfolio
            </div>
            <ul className="space-y-2 text-sm">
              <li><Link to="/#services" className="transition-colors hover:[color:hsl(var(--brand-green))]">Services</Link></li>
              <li><Link to="/work" className="transition-colors hover:[color:hsl(var(--brand-green))]">Projects</Link></li>
              <li><Link to="/#process" className="transition-colors hover:[color:hsl(var(--brand-green))]">Process</Link></li>
              <li><Link to="/#contact" className="transition-colors hover:[color:hsl(var(--brand-green))]">Hire me</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <div className="font-mono text-xs uppercase tracking-wider text-background/50 mb-4">
              Connect
            </div>
            <ul className="space-y-2 text-sm">
              <li><a href={social?.github ?? "https://github.com"} target="_blank" rel="noreferrer" className="transition-colors hover:[color:hsl(var(--brand-green))]">GitHub</a></li>
              <li><a href={social?.linkedin ?? "https://linkedin.com"} target="_blank" rel="noreferrer" className="transition-colors hover:[color:hsl(var(--brand-green))]">LinkedIn</a></li>
              {social?.old_portfolio !== "" && (
                <li><a href={social?.old_portfolio ?? "https://tinashe.co.zw"} target="_blank" rel="noreferrer" className="transition-colors hover:[color:hsl(var(--brand-green))]">Old portfolio</a></li>
              )}
            </ul>
          </div>
          <div className="md:col-span-3">
            <div className="font-mono text-xs uppercase tracking-wider text-background/50 mb-4">
              Contact
            </div>
            <ul className="space-y-2 text-sm">
              <li>{contact?.email ?? "tinaishe.marufu@gmail.com"}</li>
              <li className="text-background/70">{contact?.phone ?? "+263 776 498 283"}</li>
              <li className="text-background/70">{contact?.location ?? "Harare, Zimbabwe"}</li>
              <li className="text-background/70">{contact?.hours ?? "Mon–Fri · 9–6 CAT"}</li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-background/15 flex flex-col md:flex-row gap-4 md:items-center md:justify-between font-mono text-xs uppercase tracking-wider text-background/50">
          <div>© {new Date().getFullYear()} {footer?.copyright_name ?? "Tinashe Marufu"}</div>
          <div className="flex gap-6">
            <a href={footer?.privacy_url ?? "#"} className="hover:text-background">Privacy</a>
            <a href={footer?.terms_url ?? "#"} className="hover:text-background">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
