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
import { useSiteSetting } from "@/hooks/use-content";
import { useSEO } from "@/hooks/use-seo";

type SeoCopy = {
  title?: string;
  description?: string;
};

type SocialCopy = {
  github?: string;
  linkedin?: string;
};

const Index = () => {
  const ref = useReveal<HTMLDivElement>();
  useVisitTracker();
  const { data: seo } = useSiteSetting<SeoCopy>("seo");
  const { data: social } = useSiteSetting<SocialCopy>("social");

  const title = seo?.title ?? "Tinashe Marufu — Software Engineer · Harare, Zimbabwe";
  const description =
    seo?.description ??
    "Tinashe Marufu — software engineer based in Harare, Zimbabwe. Building production web, mobile, and AI systems for ambitious teams.";

  useSEO({
    title,
    description,
    path: "/",
    image: "/og-image.jpg",
    imageAlt: "Tinashe Marufu — Software Engineer",
    keywords: [
      "Tinashe Marufu",
      "software engineer Harare",
      "freelance developer Zimbabwe",
      "React developer",
      "TypeScript engineer",
      "full stack engineer Africa",
      "AI-assisted development",
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Tinashe Marufu",
        jobTitle: "Software Engineer",
        url: "https://tinashe.co.zw/",
        image: "https://tinashe.co.zw/og-image.jpg",
        description,
        sameAs: [social?.github, social?.linkedin].filter(Boolean),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Harare",
          addressCountry: "ZW",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Tinashe Marufu",
        url: "https://tinashe.co.zw/",
        inLanguage: "en",
      },
      {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: "Tinashe Marufu — Software Engineering",
        url: "https://tinashe.co.zw/",
        image: "https://tinashe.co.zw/og-image.jpg",
        areaServed: "Worldwide",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Harare",
          addressCountry: "ZW",
        },
      },
    ],
  });

  useEffect(() => {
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
