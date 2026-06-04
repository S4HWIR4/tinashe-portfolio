import { useTrustedBrands } from "@/hooks/use-content";

export const Marquee = () => {
  const { data } = useTrustedBrands();
  const clients = (data ?? []).map((b) => b.name);
  if (clients.length === 0) return null;

  return (
    <section className="hairline border-t border-border py-10 overflow-hidden">
      <div className="container-x mb-6">
        <div className="eyebrow">Clients I've built for</div>
      </div>
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...clients, ...clients].map((name, i) => (
            <div
              key={i}
              className="mx-10 font-display text-2xl md:text-3xl font-semibold tracking-tight text-muted-foreground/70 hover:text-foreground transition-colors"
            >
              {name}
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
      </div>
    </section>
  );
};
