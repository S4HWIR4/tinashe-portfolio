import { useEffect } from "react";

type SeoConfig = {
  title: string;
  description: string;
  path?: string;
  canonical?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "profile";
  robots?: string;
  keywords?: string | string[];
  jsonLd?: unknown | unknown[];
};

const DEFAULT_OG_IMAGE = "/og-image.jpg";
const SITE_NAME = "Tinashe Marufu";

function ensureMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement("meta");
    for (const [key, value] of Object.entries(attributes)) {
      element.setAttribute(key, value);
    }
    document.head.appendChild(element);
  }
  return element;
}

function ensureLink(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!element) {
    element = document.createElement("link");
    for (const [key, value] of Object.entries(attributes)) {
      element.setAttribute(key, value);
    }
    document.head.appendChild(element);
  }
  return element;
}

function toAbsoluteUrl(url: string, origin: string) {
  if (/^https?:\/\//i.test(url)) return url;
  return new URL(url, origin).toString();
}

function clearManagedJsonLd() {
  document.head.querySelectorAll('script[data-managed-seo-jsonld="true"]').forEach((node) => node.remove());
}

export function useSEO({
  title,
  description,
  path,
  canonical,
  image,
  imageAlt,
  type = "website",
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  keywords,
  jsonLd,
}: SeoConfig) {
  const keywordContent = Array.isArray(keywords) ? keywords.join(", ") : keywords;
  const normalizedJsonLd = jsonLd === undefined ? [] : Array.isArray(jsonLd) ? jsonLd : [jsonLd];
  const jsonLdKey = normalizedJsonLd.length ? JSON.stringify(normalizedJsonLd) : "";

  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = canonical ?? toAbsoluteUrl(path ?? window.location.pathname, origin);
    const imageUrl = toAbsoluteUrl(image ?? DEFAULT_OG_IMAGE, origin);

    document.title = title;

    ensureMeta('meta[name="description"]', { name: "description" }).setAttribute("content", description);
    ensureMeta('meta[name="robots"]', { name: "robots" }).setAttribute("content", robots);
    ensureMeta('meta[name="googlebot"]', { name: "googlebot" }).setAttribute("content", robots);

    if (keywordContent) {
      ensureMeta('meta[name="keywords"]', { name: "keywords" }).setAttribute("content", keywordContent);
    } else {
      document.head.querySelector('meta[name="keywords"]')?.remove();
    }

    ensureLink('link[rel="canonical"]', { rel: "canonical" }).setAttribute("href", canonicalUrl);

    ensureMeta('meta[property="og:title"]', { property: "og:title" }).setAttribute("content", title);
    ensureMeta('meta[property="og:description"]', { property: "og:description" }).setAttribute("content", description);
    ensureMeta('meta[property="og:type"]', { property: "og:type" }).setAttribute("content", type);
    ensureMeta('meta[property="og:url"]', { property: "og:url" }).setAttribute("content", canonicalUrl);
    ensureMeta('meta[property="og:site_name"]', { property: "og:site_name" }).setAttribute("content", SITE_NAME);
    ensureMeta('meta[property="og:image"]', { property: "og:image" }).setAttribute("content", imageUrl);
    ensureMeta('meta[property="og:image:secure_url"]', { property: "og:image:secure_url" }).setAttribute("content", imageUrl);
    ensureMeta('meta[property="og:image:alt"]', { property: "og:image:alt" }).setAttribute(
      "content",
      imageAlt ?? title
    );

    ensureMeta('meta[name="twitter:card"]', { name: "twitter:card" }).setAttribute(
      "content",
      image ? "summary_large_image" : "summary"
    );
    ensureMeta('meta[name="twitter:title"]', { name: "twitter:title" }).setAttribute("content", title);
    ensureMeta('meta[name="twitter:description"]', { name: "twitter:description" }).setAttribute("content", description);
    ensureMeta('meta[name="twitter:image"]', { name: "twitter:image" }).setAttribute("content", imageUrl);
    ensureMeta('meta[name="twitter:image:alt"]', { name: "twitter:image:alt" }).setAttribute(
      "content",
      imageAlt ?? title
    );

    clearManagedJsonLd();
    if (jsonLdKey) {
      const entries = JSON.parse(jsonLdKey) as unknown[];
      entries.forEach((entry) => {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.dataset.managedSeoJsonld = "true";
        script.textContent = JSON.stringify(entry);
        document.head.appendChild(script);
      });
    }
  }, [canonical, description, image, imageAlt, jsonLdKey, keywordContent, path, robots, title, type]);
}
