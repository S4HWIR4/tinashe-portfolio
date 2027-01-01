import { asc, eq } from "drizzle-orm";
import { db } from "../../src/db/client.js";
import { tableMap } from "../../src/db/schema.js";
import { renderHtmlDocument } from "../../src/lib/render-html.js";
import { PUBLIC_CACHE_CONTROL } from "../../src/lib/public-routes.js";
import { normalizeBlobProxyUrl } from "../../src/lib/blob.js";
import type { ApiRequest, ApiResponse } from "../../src/lib/api.js";

function extractSlug(url?: string): string | null {
  if (!url) return null;
  const parts = url.split("?")[0].split("/");
  const last = parts[parts.length - 1];
  return last || null;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const path = req.url?.split("?")[0] || "";
  const segments = path.split("/").filter(Boolean);

  // Remove 'api' and 'render' from segments
  const renderSegments = segments.slice(2);

  res.setHeader("Content-Type", "text/html; charset=utf-8");

  // Handle /api/render/work - list all projects
  if (renderSegments.length === 0 || renderSegments[0] === "work") {
    const projects = await db
      .select({ slug: tableMap.projects.slug, client: tableMap.projects.client })
      .from(tableMap.projects)
      .where(eq(tableMap.projects.published, true))
      .orderBy(asc(tableMap.projects.sortOrder));

    const title = "Case Studies — Tinashe Marufu";
    const description =
      "Case studies from Tinashe Marufu: production software shipped for biotech, fintech, logistics, and AI platforms.";
    const canonical = "https://tinashe.co.zw/work";

    res.setHeader("Cache-Control", PUBLIC_CACHE_CONTROL);
    res.end(
      renderHtmlDocument({
        title,
        description,
        canonical,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: title,
            description,
            url: canonical,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: projects.map((project, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: `https://tinashe.co.zw/work/${project.slug}`,
                name: project.client,
              })),
            },
          },
        ],
        bodyHeading: title,
        bodyText: description,
      })
    );
    return;
  }

  // Handle /api/render/project/[slug] - individual project
  if (renderSegments[0] === "project") {
    const slug = renderSegments[1] || extractSlug(req.url);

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
    return;
  }

  // Unknown render route
  res.statusCode = 404;
  res.end(
    renderHtmlDocument({
      title: "Not found — Tinashe Marufu",
      description: "The page you're looking for could not be found.",
      canonical: "https://tinashe.co.zw",
      robots: "noindex, nofollow",
      bodyHeading: "Not found",
    })
  );
}
