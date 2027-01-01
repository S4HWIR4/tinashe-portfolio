import { methodRouter, ApiError, json, type ApiRequest, type ApiResponse } from "../src/lib/api.js";
import { createListHandler, createProjectBySlugHandler, PUBLIC_CACHE_CONTROL, parseJsonFields } from "../src/lib/public-routes.js";
import { and, desc, eq, gte } from "drizzle-orm";
import { db } from "../src/db/client.js";
import { inquiries, siteSettings } from "../src/db/schema.js";
import { getDefaultSiteSetting } from "../src/lib/site-settings.js";

const sensitiveSettingsKeys = new Set([
  "contact_private",
  "admin_email",
  "admin_phone",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 5000;
const MAX_NAME_LENGTH = 120;
const MAX_COMPANY_LENGTH = 160;
const MAX_SOURCE_LENGTH = 120;
const MIN_FORM_FILL_MS = 1500;
const IP_WINDOW_MS = 10 * 60 * 1000;
const IP_LIMIT = 5;
const EMAIL_WINDOW_MS = 60 * 60 * 1000;
const EMAIL_LIMIT = 3;
const DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000;

const ipAttempts = new Map<string, number[]>();

type InquiryBody = {
  name?: string | null;
  email?: string | null;
  company?: string | null;
  message?: string | null;
  source?: string | null;
  website?: string | null;
  started_at?: number | string | null;
};

function normalizeOptionalText(value: string | null | undefined, maxLength: number) {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLength);
}

function getClientIp(req: ApiRequest) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string") {
    return forwarded.split(",")[0]?.trim() || null;
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0]?.split(",")[0]?.trim() || null;
  }

  const realIp = req.headers["x-real-ip"];
  if (typeof realIp === "string") return realIp.trim() || null;
  if (Array.isArray(realIp) && realIp.length > 0) return realIp[0]?.trim() || null;

  return req.socket.remoteAddress ?? null;
}

function allowInWindow(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const active = (ipAttempts.get(key) ?? []).filter((timestamp) => now - timestamp < windowMs);

  if (active.length >= limit) {
    ipAttempts.set(key, active);
    return false;
  }

  active.push(now);
  ipAttempts.set(key, active);
  return true;
}

// Public inquiry submission
async function createInquiry(req: ApiRequest, res: ApiResponse) {
  const body = await readInquiryBody(req);

  if (body.website?.trim()) {
    json(res, { ok: true });
    return;
  }

  const startedAt = typeof body.started_at === "number" ? body.started_at : Number(body.started_at);
  if (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < MIN_FORM_FILL_MS) {
    throw new ApiError("Please wait a moment and try again.", 429);
  }

  const name = normalizeOptionalText(body.name, MAX_NAME_LENGTH);
  const email = body.email?.trim().toLowerCase();
  const company = normalizeOptionalText(body.company, MAX_COMPANY_LENGTH);
  const message = body.message?.trim();
  const source = normalizeOptionalText(body.source, MAX_SOURCE_LENGTH);

  if (!email) throw new ApiError("Email is required", 400);
  if (!EMAIL_REGEX.test(email)) throw new ApiError("Enter a valid email address", 400);
  if (!message) throw new ApiError("Message is required", 400);
  if (message.length < MIN_MESSAGE_LENGTH) throw new ApiError("Message is too short", 400);
  if (message.length > MAX_MESSAGE_LENGTH) throw new ApiError("Message too long", 400);

  const clientIp = getClientIp(req);
  if (clientIp && !allowInWindow(`inquiry:${clientIp}`, IP_LIMIT, IP_WINDOW_MS)) {
    throw new ApiError("Too many messages from this connection. Please try again later.", 429);
  }

  const sinceEmail = new Date(Date.now() - EMAIL_WINDOW_MS);
  const recentFromEmail = await db
    .select({ createdAt: inquiries.createdAt, message: inquiries.message })
    .from(inquiries)
    .where(and(eq(inquiries.email, email), gte(inquiries.createdAt, sinceEmail)))
    .orderBy(desc(inquiries.createdAt))
    .limit(EMAIL_LIMIT);

  if (recentFromEmail.length >= EMAIL_LIMIT) {
    throw new ApiError("Too many recent messages from this email address. Please try again later.", 429);
  }

  const duplicateSince = new Date(Date.now() - DUPLICATE_WINDOW_MS);
  const duplicate = await db
    .select({ id: inquiries.id })
    .from(inquiries)
    .where(and(eq(inquiries.email, email), eq(inquiries.message, message), gte(inquiries.createdAt, duplicateSince)))
    .limit(1);

  if (duplicate.length > 0) {
    throw new ApiError("This message was already received.", 409);
  }

  await db.insert(inquiries).values({
    name,
    email,
    company,
    message,
    source,
  });

  json(res, { ok: true });
}

async function readInquiryBody(req: ApiRequest): Promise<InquiryBody> {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : ({} as InquiryBody));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

// Public settings endpoint
async function getPublicSetting(req: ApiRequest, res: ApiResponse, key: string) {
  if (sensitiveSettingsKeys.has(key)) throw new ApiError("Forbidden", 403);

  const [setting] = await db.select().from(siteSettings).where(eq(siteSettings.key, key)).limit(1);

  res.setHeader("Cache-Control", PUBLIC_CACHE_CONTROL);
  if (!setting) {
    const defaultValue = getDefaultSiteSetting(key);
    if (!defaultValue) throw new ApiError("Not found", 404);
    json(res, normalizeBlobUrls(defaultValue));
    return;
  }

  json(res, normalizeBlobUrls(parseJsonFields([setting])[0].value));
}

// Normalize blob URLs in settings values (handles nested objects and arrays)
function normalizeBlobUrls(value: unknown): unknown {
  if (typeof value === "string") {
    // Convert direct blob storage URLs to proxy URLs
    if (value.includes(".blob.vercel-storage.com")) {
      try {
        const url = new URL(value);
        if (url.hostname.endsWith(".blob.vercel-storage.com")) {
          const pathname = decodeURIComponent(url.pathname.replace(/^\//, ""));
          return `/api/blob/${encodeURIComponent(pathname)}`;
        }
      } catch {
        // Not a valid URL, return as-is
      }
    }
    return value;
  }

  if (Array.isArray(value)) {
    return value.map(normalizeBlobUrls);
  }

  if (value instanceof Date || value === null || typeof value !== "object") {
    return value;
  }

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, normalizeBlobUrls(v)])
  );
}

// Public list endpoints
const listEndpoints: Record<string, ReturnType<typeof createListHandler>> = {
  "about-highlights": createListHandler("about-highlights"),
  certifications: createListHandler("certifications"),
  education: createListHandler("education"),
  experiences: createListHandler("experiences"),
  packages: createListHandler("packages"),
  "process-steps": createListHandler("process-steps"),
  projects: createListHandler("projects"),
  "service-areas": createListHandler("service-areas"),
  skills: createListHandler("skills"),
  "team-members": createListHandler("team-members"),
  testimonials: createListHandler("testimonials"),
  "trusted-brands": createListHandler("trusted-brands"),
};

// Main public router
async function publicRouter(req: ApiRequest, res: ApiResponse) {
  const path = req.url?.split("?")[0] || "";
  const segments = path.split("/").filter(Boolean);

  // Remove 'api' from segments
  const publicSegments = segments.slice(1);

  if (publicSegments.length === 0) {
    throw new ApiError("Not found", 404);
  }

  const resource = publicSegments[0];
  const id = publicSegments[1];

  // Handle inquiries (public POST only)
  if (resource === "inquiries") {
    if (req.method === "POST") {
      return createInquiry(req, res);
    }
    throw new ApiError("Method not allowed", 405);
  }

  // Handle public settings
  if (resource === "settings" && id) {
    if (req.method === "GET") {
      return getPublicSetting(req, res, id);
    }
    throw new ApiError("Method not allowed", 405);
  }

  // Handle projects by slug
  if (resource === "projects" && id) {
    const slugHandler = createProjectBySlugHandler();
    return slugHandler(req, res);
  }

  // Handle list endpoints
  if (listEndpoints[resource]) {
    return listEndpoints[resource](req, res);
  }

  throw new ApiError("Not found", 404);
}

export default methodRouter({
  GET: publicRouter,
  POST: publicRouter,
});
