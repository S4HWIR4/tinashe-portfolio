import { useTrustedBrands } from "@/hooks/use-content";
type TrustedBrand = {
  id: string;
  name: string;
  logoUrl?: string | null;
  websiteUrl?: string | null;
  sortOrder?: number;
  visible?: boolean;
};

const brandItemClass =
  "group mx-8 inline-flex h-14 min-w-[120px] items-center justify-center transition-colors";

const BrandItem = ({ brand }: { brand: TrustedBrand }) => {
  const content = brand.logoUrl ? (
    <img
      src={brand.logoUrl}
      alt={brand.name}
      loading="lazy"
      decoding="async"
      className="max-h-10 max-w-[160px] object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
    />
  ) : (
    <span className="font-display text-2xl font-semibold tracking-tight text-muted-foreground/70 transition-colors group-hover:text-foreground md:text-3xl">
      {brand.name}
    </span>
  );

  if (brand.websiteUrl) {
    return (
      <a
        href={brand.websiteUrl}
        target="_blank"
        rel="noreferrer"
        className={brandItemClass}
        aria-label={brand.name}
      >
        {content}
      </a>
    );
  }

  return <div className={brandItemClass}>{content}</div>;
};

export const Marquee = () => {
  const { data } = useTrustedBrands();
  const brands = data ?? [];
  if (brands.length === 0) return null;

  return (
    <section className="hairline border-t border-border py-10 overflow-hidden">
      <div className="container-x mb-6">
        <div className="eyebrow">Clients I've built for</div>
      </div>
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...brands, ...brands].map((brand, i) => (
            <BrandItem key={`${brand.id}-${i}`} brand={brand} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
      </div>
    </section>
  );
};
