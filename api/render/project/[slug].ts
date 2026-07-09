import { eq } from "drizzle-orm";
import { db } from "../../../src/db/client.js";
import { tableMap } from "../../../src/db/schema.js";
import { renderHtmlDocument } from "../../../src/lib/render-html.js";
import { PUBLIC_CACHE_CONTROL } from "../../../src/lib/public-routes.js";
import { normalizeBlobProxyUrl } from "../../../src/lib/blob.js";
import type { ApiRequest, ApiResponse } from "../../../src/lib/api.js";

function extractSlug(url?: string): string | null {
  if (!url) return null;
  const parts = url.split("?")[0].split("/");
  const last = parts[parts.length - 1];
  return last || null;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const slug = extractSlug(req.url);
  res.setHeader("Content-Type", "text/html; charset=utf-8");

  if (!slug) {
    res.statusCode = 400;
    res.end(
      renderHtmlDocument({
        title: "Case study not found — Tinashe Marufu",
        description: "The case study you're looking for could not be found.",
        canonical: "https://tinashe.co.zw/work",
        robots: "noindex, nofollow",
        bodyHeading: "Case study not found",
      })
    );
    return;
  }

  const [project] = await db
    .select()
    .from(tableMap.projects)
    .where(eq(tableMap.projects.slug, slug))
    .limit(1);

  if (!project || !project.published) {
    res.statusCode = 404;
    res.end(
      renderHtmlDocument({
        title: "Case study not found — Tinashe Marufu",
        description: "The case study you're looking for could not be found.",
        canonical: `https://tinashe.co.zw/work/${slug}`,
        robots: "noindex, nofollow",
        bodyHeading: "Case study not found",
      })
    );
    return;
  }

  const canonical = `https://tinashe.co.zw/work/${project.slug}`;
  const description =
    project.summary ?? project.tagline ?? `${project.client} case study by Tinashe Marufu.`;
  const coverImage = project.coverImage ? normalizeBlobProxyUrl(project.coverImage) : project.coverImage;

  res.setHeader("Cache-Control", PUBLIC_CACHE_CONTROL);
  res.end(
    renderHtmlDocument({
      title: `${project.client} — Case Study · Tinashe Marufu`,
      description,
      canonical,
      image: coverImage,
      imageAlt: `${project.client} case study cover`,
      type: "article",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${project.client} — ${project.title}`,
          description,
          image: coverImage
            ? new URL(coverImage, "https://tinashe.co.zw").toString()
            : "https://tinashe.co.zw/og-image.jpg",
          dateModified: project.updatedAt,
          author: { "@type": "Person", name: "Tinashe Marufu", url: "https://tinashe.co.zw/" },
          publisher: { "@type": "Person", name: "Tinashe Marufu" },
          mainEntityOfPage: canonical,
          url: project.projectUrl ?? canonical,
        },
      ],
      bodyHeading: `${project.client} — ${project.title}`,
      bodyText: description,
    })
  );
}
