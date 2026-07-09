// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.
import "dotenv/config";
import { writeFileSync } from "fs";
import { resolve } from "path";
import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import { eq } from "drizzle-orm";
import { projects } from "../src/db/schema";

const BASE_URL = "https://tinashe.co.zw";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const today = new Date().toISOString().split("T")[0];

const staticEntries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0", lastmod: today },
  { path: "/work", changefreq: "weekly", priority: "0.9", lastmod: today },
];

async function fetchProjectSlugs(): Promise<SitemapEntry[]> {
  try {
    const url = process.env.TURSO_DATABASE_URL ?? "file:./local.db";
    const authToken = process.env.TURSO_AUTH_TOKEN;
    const client = createClient({ url, authToken });
    const db = drizzle(client);

    const rows = await db
      .select({ slug: projects.slug, updatedAt: projects.updatedAt })
      .from(projects)
      .where(eq(projects.published, true));
    return rows
      .filter((r) => r.slug)
      .map((r) => ({
        path: `/work/${r.slug}`,
        lastmod: r.updatedAt ? new Date(r.updatedAt).toISOString().split("T")[0] : today,
        changefreq: "monthly" as const,
        priority: "0.8",
      }));
  } catch (err) {
    console.error("Failed to fetch project slugs for sitemap:", err);
    return [];
  }
}

function build(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      "  <url>",
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n")
  );
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

const dynamic = await fetchProjectSlugs();
const all = [...staticEntries, ...dynamic];
writeFileSync(resolve("public/sitemap.xml"), build(all));
console.log(`sitemap.xml written (${all.length} entries)`);
