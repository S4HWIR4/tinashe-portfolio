import { eq } from "drizzle-orm";
import { methodRouter, json, ApiError, type ApiRequest, type ApiResponse } from "../../src/lib/api.ts";
import { db } from "../../src/db/client.ts";
import { siteSettings } from "../../src/db/schema.ts";
import { parseJsonFields, PUBLIC_CACHE_CONTROL } from "../../src/lib/public-routes.ts";

const sensitiveKeys = new Set([
  "contact_private",
  "admin_email",
  "admin_phone",
]);

async function getSetting(req: ApiRequest, res: ApiResponse) {
  const key = req.url?.split("/").pop()?.split("?")[0];
  if (!key) throw new ApiError("Key required", 400);
  if (sensitiveKeys.has(key)) throw new ApiError("Forbidden", 403);

  const [setting] = await db.select().from(siteSettings).where(eq(siteSettings.key, key)).limit(1);
  if (!setting) throw new ApiError("Not found", 404);

  res.setHeader("Cache-Control", PUBLIC_CACHE_CONTROL);
  json(res, parseJsonFields([setting])[0].value);
}

export default methodRouter({
  GET: getSetting,
});
