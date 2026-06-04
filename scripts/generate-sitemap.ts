// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.
import { writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://tinashe.co.zw";
const SUPABASE_URL = "https://khslfrxpqmvbezidtdvw.supabase.co";
const SUPABASE_ANON =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtoc2xmcnhwcW12YmV6aWR0ZHZ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcyODYzNjIsImV4cCI6MjA5Mjg2MjM2Mn0.efspkMD8bHJQU34wKud97D5eH0Ve2g5EKTW0nrzuLBg";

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
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/projects?select=slug,updated_at`,
      {
        headers: {
          apikey: SUPABASE_ANON,
          Authorization: `Bearer ${SUPABASE_ANON}`,
        },
      }
    );
    if (!res.ok) return [];
    const rows = (await res.json()) as { slug: string; updated_at?: string }[];
    return rows
      .filter((r) => r.slug)
      .map((r) => ({
        path: `/work/${r.slug}`,
        lastmod: r.updated_at ? r.updated_at.split("T")[0] : today,
        changefreq: "monthly" as const,
        priority: "0.8",
      }));
  } catch {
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