import { asc, eq } from "drizzle-orm";
import { db } from "../../src/db/client.js";
import { tableMap } from "../../src/db/schema.js";
import { renderHtmlDocument } from "../../src/lib/render-html.js";
import { PUBLIC_CACHE_CONTROL } from "../../src/lib/public-routes.js";
import type { ApiRequest, ApiResponse } from "../../src/lib/api.js";

export default async function handler(_req: ApiRequest, res: ApiResponse) {
  const projects = await db
    .select({ slug: tableMap.projects.slug, client: tableMap.projects.client })
    .from(tableMap.projects)
    .where(eq(tableMap.projects.published, true))
    .orderBy(asc(tableMap.projects.sortOrder));

  const title = "Case Studies — Tinashe Marufu";
  const description =
    "Case studies from Tinashe Marufu: production software shipped for biotech, fintech, logistics, and AI platforms.";
  const canonical = "https://tinashe.co.zw/work";

  res.setHeader("Content-Type", "text/html; charset=utf-8");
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
}
