import { and, eq, desc, asc, sql } from "drizzle-orm";
import { db } from "../db/client.js";
import { tableMap, adminTables, type TableName, siteSettings, inquiries, userRoles, siteVisits, user } from "../db/schema.js";
import { requireAdmin, json, ApiError, readBody, type ApiRequest, type ApiResponse } from "./api.js";
import { parseJsonFields } from "./public-routes.js";
import { PRIMARY_ADMIN_EMAIL } from "./admin-access.js";
import { getDefaultSiteSetting } from "./site-settings.js";

const jsonColumns = ["features", "outcomes", "approach", "services", "stack", "metrics"];

const snakeToCamel = (key: string) => key.replace(/_([a-z])/g, (_, char: string) => char.toUpperCase());
const camelToSnake = (key: string) => key.replace(/([A-Z])/g, "_$1").toLowerCase();

function mapKeys(value: unknown, mapKey: (key: string) => string): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => mapKeys(item, mapKey));
  }

  if (value instanceof Date || value === null || typeof value !== "object") {
    return value;
  }

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).map(([key, nested]) => [mapKey(key), mapKeys(nested, mapKey)])
  );
}

function normalizeAdminPayload(data: Record<string, unknown>): Record<string, unknown> {
  return mapKeys(data, snakeToCamel) as Record<string, unknown>;
}

function toAdminShape<T>(data: T): T {
  return mapKeys(data, camelToSnake) as T;
}

export function stringifyJsonFields(data: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = { ...data };
  for (const col of jsonColumns) {
    if (col in out && (Array.isArray(out[col]) || typeof out[col] === "object")) {
      out[col] = JSON.stringify(out[col]);
    }
  }
  return out;
}

export function cleanPayload(data: Record<string, unknown>): Record<string, unknown> {
  const payload = stringifyJsonFields(normalizeAdminPayload(data));
  delete payload.id;
  delete payload.createdAt;
  delete payload.updatedAt;
  return payload;
}

export function getTable(name: string): TableName {
  if (!adminTables.includes(name as TableName)) {
    throw new ApiError("Invalid table", 400);
  }
  return name as TableName;
}

export async function listTable(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const tableName = getTable(req.url?.split("/")[3] ?? "");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = tableMap[tableName] as any;

  const hasSortOrder = "sortOrder" in table;
  const orderBy = hasSortOrder ? asc(table.sortOrder) : desc(table.createdAt);

  const rows = await db.select().from(table).orderBy(orderBy);
  json(res, toAdminShape(parseJsonFields(rows)));
}

export async function createRecord(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const tableName = getTable(req.url?.split("/")[3] ?? "");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = tableMap[tableName] as any;
  const body = await readBody<Record<string, unknown>>(req);

  const payload = cleanPayload(body);
  const rows = (await db.insert(table).values(payload).returning()) as Record<string, unknown>[];
  json(res, toAdminShape(parseJsonFields(rows)[0]), 201);
}

export async function getRecord(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const tableName = getTable(req.url?.split("/")[3] ?? "");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = tableMap[tableName] as any;
  const id = req.url?.split("/")[4]?.split("?")[0];
  if (!id) throw new ApiError("ID required", 400);

  const [row] = await db.select().from(table).where(eq(table.id, id)).limit(1);
  if (!row) throw new ApiError("Not found", 404);
  json(res, toAdminShape(parseJsonFields([row])[0]));
}

export async function updateRecord(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const tableName = getTable(req.url?.split("/")[3] ?? "");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = tableMap[tableName] as any;
  const id = req.url?.split("/")[4]?.split("?")[0];
  if (!id) throw new ApiError("ID required", 400);

  const body = await readBody<Record<string, unknown>>(req);
  const payload = cleanPayload(body);
  payload.updatedAt = new Date();

  const rows = (await db.update(table).set(payload).where(eq(table.id, id)).returning()) as Record<string, unknown>[];
  const row = rows[0];
  if (!row) throw new ApiError("Not found", 404);
  json(res, toAdminShape(parseJsonFields([row])[0]));
}

export async function deleteRecord(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const tableName = getTable(req.url?.split("/")[3] ?? "");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = tableMap[tableName] as any;
  const id = req.url?.split("/")[4]?.split("?")[0];
  if (!id) throw new ApiError("ID required", 400);

  await db.delete(table).where(eq(table.id, id));
  json(res, { ok: true });
}

export async function toggleVisible(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const tableName = getTable(req.url?.split("/")[3] ?? "");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = tableMap[tableName] as any;
  const id = req.url?.split("/")[4]?.split("?")[0];
  if (!id) throw new ApiError("ID required", 400);
  if (!("visible" in table)) throw new ApiError("Table has no visible column", 400);

  const [existing] = await db.select({ visible: table.visible }).from(table).where(eq(table.id, id)).limit(1);
  if (!existing) throw new ApiError("Not found", 404);

  const rows = (await db
    .update(table)
    .set({ visible: !existing.visible, updatedAt: new Date() })
    .where(eq(table.id, id))
    .returning()) as Record<string, unknown>[];
  const row = rows[0];
  json(res, toAdminShape(parseJsonFields([row])[0]));
}

// Settings
export async function getSetting(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const key = req.url?.split("/").pop()?.split("?")[0];
  if (!key) throw new ApiError("Key required", 400);

  const [setting] = await db.select().from(siteSettings).where(eq(siteSettings.key, key)).limit(1);
  if (!setting) {
    const defaultValue = getDefaultSiteSetting(key);
    if (!defaultValue) throw new ApiError("Not found", 404);
    json(res, { key, value: defaultValue, updatedAt: null });
    return;
  }

  json(res, parseJsonFields([setting])[0]);
}

export async function updateSetting(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const key = req.url?.split("/").pop()?.split("?")[0];
  if (!key) throw new ApiError("Key required", 400);

  const body = await readBody<Record<string, unknown>>(req);
  const value = body.value;

  await db
    .insert(siteSettings)
    .values({ key, value: JSON.stringify(value) })
    .onConflictDoUpdate({
      target: siteSettings.key,
      set: { value: JSON.stringify(value), updatedAt: new Date() },
    });

  json(res, { ok: true });
}

// Inquiries
export async function listInquiries(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const status = req.url?.split("?")[1]?.match(/status=([^&]*)/)?.[1];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let query = db.select().from(inquiries).orderBy(desc(inquiries.createdAt)) as any;
  if (status) {
    query = query.where(eq(inquiries.status, status));
  }

  const rows = await query;
  json(res, toAdminShape(rows));
}

export async function updateInquiryStatus(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const id = req.url?.split("/")[4]?.split("?")[0];
  if (!id) throw new ApiError("ID required", 400);

  const body = await readBody<{ status: string }>(req);
  if (!["new", "contacted", "archived"].includes(body.status)) {
    throw new ApiError("Invalid status", 400);
  }

  await db.update(inquiries).set({ status: body.status }).where(eq(inquiries.id, id));
  json(res, { ok: true });
}

export async function deleteInquiry(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const id = req.url?.split("/")[4]?.split("?")[0];
  if (!id) throw new ApiError("ID required", 400);

  await db.delete(inquiries).where(eq(inquiries.id, id));
  json(res, { ok: true });
}

// Team / admin roles
export async function listAdmins(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const rows = await db
    .select({
      id: userRoles.id,
      userId: userRoles.userId,
      role: userRoles.role,
      createdAt: userRoles.createdAt,
      email: user.email,
      name: user.name,
      image: user.image,
    })
    .from(userRoles)
    .leftJoin(user, eq(user.id, userRoles.userId))
    .where(and(eq(userRoles.role, "admin"), eq(user.email, PRIMARY_ADMIN_EMAIL)))
    .orderBy(desc(userRoles.createdAt));
  json(res, toAdminShape(rows));
}

export async function grantAdmin(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  await readBody<{ userId?: string; email?: string }>(req);
  throw new ApiError("Admin access is locked to the single approved Google account.", 403);
}

export async function revokeAdmin(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const id = req.url?.split("/")[4]?.split("?")[0];
  if (!id) throw new ApiError("ID required", 400);
  throw new ApiError("Admin access is locked to the single approved Google account.", 403);
}

// Analytics
export async function getAnalytics(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const since30 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const since7 = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const visits30 = await db.$count(siteVisits, sql`${siteVisits.createdAt} >= ${since30}`);
  const visits7 = await db.$count(siteVisits, sql`${siteVisits.createdAt} >= ${since7}`);
  const visitsTotal = await db.$count(siteVisits);
  const newInquiries = await db.$count(inquiries, eq(inquiries.status, "new"));
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const projectsTotal = await db.$count(tableMap.projects as any);

  const recentInquiries = await db
    .select()
    .from(inquiries)
    .orderBy(desc(inquiries.createdAt))
    .limit(5);

  const recentVisits = await db
    .select()
    .from(siteVisits)
    .where(sql`${siteVisits.createdAt} >= ${since30}`)
    .orderBy(desc(siteVisits.createdAt))
    .limit(100);


  json(res, {
    visits30,
    visits7,
    visitsTotal,
    newInquiries,
    projectsTotal,
    recentInquiries: toAdminShape(recentInquiries),
    recentVisits: toAdminShape(recentVisits),
  });
}
