import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/site/LogoMark";
import { ThemeToggle } from "@/components/site/ThemeToggle";

const NAV = [
  { label: "Work", to: "/work" },
  { label: "About", to: "/#about" },
  { label: "Process", to: "/#process" },
  { label: "Contact", to: "/#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <LogoMark variant="dark" className="h-9" />
          <span className="font-display text-lg font-semibold tracking-tight">
            Tinashe Marufu
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => {
            const active = item.to.startsWith("/") && !item.to.includes("#") && pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`font-mono text-xs uppercase tracking-wider transition-colors hover:[color:hsl(var(--brand-green))] ${
                  active ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            to="/#contact"
            className="inline-flex h-9 items-center rounded-sm px-4 font-mono text-xs uppercase tracking-wider transition-all hover:-translate-y-0.5"
            style={{ background: "hsl(var(--brand-orange))", color: "hsl(var(--brand-white))" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "hsl(var(--brand-green))";
              e.currentTarget.style.color = "hsl(var(--brand-white))";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "hsl(var(--brand-orange))";
              e.currentTarget.style.color = "hsl(var(--brand-white))";
            }}
          >
            Hire Me
          </Link>
        </div>
      </div>
    </header>
  );
};
