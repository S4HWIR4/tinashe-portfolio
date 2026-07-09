import type { IncomingMessage, ServerResponse } from "http";
import { eq } from "drizzle-orm";
import { auth } from "./auth.js";
import { db } from "../db/client.js";
import { userRoles, user } from "../db/schema.js";
import { isAllowedAdminEmail } from "./admin-access.js";

export type ApiRequest = IncomingMessage & {
  query: Record<string, string | string[]>;
  cookies: Record<string, string | undefined>;
  url?: string;
};

export type ApiResponse = ServerResponse;

export type Handler = (req: ApiRequest, res: ApiResponse) => Promise<void> | void;

const NO_STORE_CACHE_CONTROL = "no-store, max-age=0";

export function json(res: ApiResponse, data: unknown, status = 200) {
  res.statusCode = status;
  if (!res.hasHeader("Cache-Control")) {
    res.setHeader("Cache-Control", NO_STORE_CACHE_CONTROL);
  }
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
}

export function error(res: ApiResponse, message: string, status = 500) {
  res.statusCode = status;
  if (!res.hasHeader("Cache-Control")) {
    res.setHeader("Cache-Control", NO_STORE_CACHE_CONTROL);
  }
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ error: message }));
}

export async function readBody<T = unknown>(req: ApiRequest): Promise<T> {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : ({} as T));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

export async function getSession(req: ApiRequest) {
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      value.forEach((v) => headers.append(key, v));
    } else {
      headers.set(key, value);
    }
  }
  return auth.api.getSession({ headers });
}

export async function requireAuth(req: ApiRequest) {
  const session = await getSession(req);
  if (!session) {
    throw new ApiError("Unauthorized", 401);
  }
  return session;
}

export async function ensureAdminRole(userId: string) {
  const [authUser] = await db
    .select({ email: user.email })
    .from(user)
    .where(eq(user.id, userId))
    .limit(1);

  if (!authUser || !isAllowedAdminEmail(authUser.email)) {
    return false;
  }

  await db
    .insert(userRoles)
    .values({ userId, role: "admin" })
    .onConflictDoNothing();

  return true;
}

export async function requireAdmin(req: ApiRequest) {
  const session = await requireAuth(req);
  const isAdmin = await ensureAdminRole(session.user.id);
  if (!isAdmin) {
    throw new ApiError("Forbidden", 403);
  }
  return session;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
  }
}

export function methodRouter(
  methods: Partial<Record<string, Handler>>,
  fallback?: Handler
): Handler {
  return async (req, res) => {
    const method = req.method ?? "GET";
    const handler = methods[method] ?? fallback;
    if (!handler) {
      res.statusCode = 405;
      res.setHeader("Allow", Object.keys(methods).join(", "));
      res.end(JSON.stringify({ error: "Method not allowed" }));
      return;
    }
    try {
      await handler(req, res);
    } catch (err) {
      if (err instanceof ApiError) {
        error(res, err.message, err.status);
      } else {
        console.error(err);
        error(res, err instanceof Error ? err.message : "Internal server error");
      }
    }
  };
}

export function withError(handler: Handler): Handler {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (err) {
      if (err instanceof ApiError) {
        error(res, err.message, err.status);
      } else {
        console.error(err);
        error(res, err instanceof Error ? err.message : "Internal server error");
      }
    }
  };
}
