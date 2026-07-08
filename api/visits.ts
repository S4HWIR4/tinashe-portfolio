import { methodRouter, readBody, json, ApiError, type ApiRequest, type ApiResponse } from "../src/lib/api.ts";
import { db } from "../src/db/client.ts";
import { siteVisits } from "../src/db/schema.ts";

async function createVisit(req: ApiRequest, res: ApiResponse) {
  const body = await readBody<Record<string, string>>(req);

  const path = body.path?.trim();
  if (!path || path.length > 2048) throw new ApiError("Invalid path", 400);

  await db.insert(siteVisits).values({
    path,
    referrer: body.referrer || null,
    userAgent: body.user_agent || null,
    sessionId: body.session_id || null,
  });

  json(res, { ok: true });
}

export default methodRouter({
  POST: createVisit,
});
