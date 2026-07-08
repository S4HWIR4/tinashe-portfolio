// Minimal static HTML documents served to link-unfurling bots (Slack, Twitter,
// LinkedIn, Discord, etc.) that don't execute JS, so shared /work/:slug links
// show the actual project's title/description/image instead of the homepage's.
// Regular browsers never hit this — see the user-agent-gated rewrites in vercel.json.

export type RenderMeta = {
  title: string;
  description: string;
  canonical: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  robots?: string;
  jsonLd?: unknown[];
  bodyHeading: string;
  bodyText?: string;
};

const SITE_NAME = "Tinashe Marufu";
const DEFAULT_IMAGE = "https://tinashe.co.zw/og-image.jpg";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function toAbsoluteUrl(url: string | null | undefined, base = "https://tinashe.co.zw") {
  if (!url) return DEFAULT_IMAGE;
  if (/^https?:\/\//i.test(url)) return url;
  return new URL(url, base).toString();
}

export function renderHtmlDocument(meta: RenderMeta): string {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const canonical = escapeHtml(meta.canonical);
  const image = escapeHtml(toAbsoluteUrl(meta.image));
  const imageAlt = escapeHtml(meta.imageAlt ?? meta.title);
  const type = meta.type ?? "website";
  const robots = escapeHtml(meta.robots ?? "index, follow");
  const jsonLdScripts = (meta.jsonLd ?? [])
    .map((entry) => `<script type="application/ld+json">${JSON.stringify(entry)}</script>`)
    .join("\n    ");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${canonical}" />

    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:secure_url" content="${image}" />
    <meta property="og:image:alt" content="${imageAlt}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${imageAlt}" />
    ${jsonLdScripts}
  </head>
  <body>
    <h1>${escapeHtml(meta.bodyHeading)}</h1>
    ${meta.bodyText ? `<p>${escapeHtml(meta.bodyText)}</p>` : ""}
  </body>
</html>`;
}
