import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Stats } from "@/components/site/Stats";
import { Work } from "@/components/site/Work";
import { Testimonial } from "@/components/site/Testimonial";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import { About } from "@/components/site/About";
import { TechStack } from "@/components/site/TechStack";
import { AIWorkflow } from "@/components/site/AIWorkflow";
import { useEffect } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { useVisitTracker } from "@/hooks/use-visit-tracker";

const Index = () => {
  const ref = useReveal<HTMLDivElement>();
  useVisitTracker();

  useEffect(() => {
    document.title = "Tinashe Marufu — Software Engineer · Harare";
    const meta = document.querySelector('meta[name="description"]');
    const desc =
      "Tinashe Marufu — software engineer based in Harare, Zimbabwe. Building production web, mobile, and AI systems for ambitious teams.";
    if (meta) meta.setAttribute("content", desc);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = desc;
      document.head.appendChild(m);
    }

    // Smooth scroll for in-page hash links
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const hash = href.includes("#") ? "#" + href.split("#")[1] : "";
      if (!hash || hash === "#") return;
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", hash);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main ref={ref}>
        <Hero />
        <Marquee />
        <Services />
        <TechStack />
        <AIWorkflow />
        <About />
        <Stats />
        <Work />
        <Process />
        <Testimonial />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
