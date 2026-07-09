import { eq, desc, asc } from "drizzle-orm";
import { db } from "../db/client.js";
import { tableMap, type TableName } from "../db/schema.js";
import type { ApiRequest, ApiResponse, Handler } from "./api.js";
import { json, ApiError } from "./api.js";

const visibilityColumn: Partial<Record<TableName, string>> = {
  projects: "published",
};

// Public content is admin-edited and changes rarely — let Vercel's CDN absorb
// repeat traffic instead of hitting the database on every page view.
export const PUBLIC_CACHE_CONTROL = "public, s-maxage=300, stale-while-revalidate=3600";

export function createListHandler(tableName: TableName): Handler {
  return async (_req: ApiRequest, res: ApiResponse) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const table = tableMap[tableName] as any;
    const visibleCol = visibilityColumn[tableName] ?? "visible";

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let query = db.select().from(table) as any;

    if (visibleCol in table) {
      query = query.where(eq(table[visibleCol], true));
    }

    if ("sortOrder" in table) {
      query = query.orderBy(asc(table.sortOrder));
    } else if ("createdAt" in table) {
      query = query.orderBy(asc(table.createdAt));
    }

    const data = await query;
    res.setHeader("Cache-Control", PUBLIC_CACHE_CONTROL);
    json(res, parseJsonFields(data));
  };
}

export function createProjectBySlugHandler(): Handler {
  return async (req: ApiRequest, res: ApiResponse) => {
    const slug = extractSlug(req.url);
    if (!slug) throw new ApiError("Slug required", 400);

    const [project] = await db
      .select()
      .from(tableMap.projects)
      .where(eq(tableMap.projects.slug, slug))
      .limit(1);

    if (!project || !project.published) {
      throw new ApiError("Not found", 404);
    }

    res.setHeader("Cache-Control", PUBLIC_CACHE_CONTROL);
    json(res, parseJsonFields([project])[0]);
  };
}

function extractSlug(url?: string): string | null {
  if (!url) return null;
  const parts = url.split("?")[0].split("/");
  const last = parts[parts.length - 1];
  return last || null;
}

export function parseJsonFields(rows: Record<string, unknown>[]): Record<string, unknown>[] {
  const jsonColumns = ["features", "outcomes", "approach", "services", "stack", "metrics", "value"];
  return rows.map((row) => {
    const parsed: Record<string, unknown> = { ...row };
    for (const col of jsonColumns) {
      if (col in parsed && typeof parsed[col] === "string") {
        try {
          parsed[col] = JSON.parse(parsed[col] as string);
        } catch {
          // leave as string
        }
      }
    }
    return parsed;
  });
}
