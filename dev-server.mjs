import "dotenv/config";
import { createServer } from "vite";
import { auth } from "./src/lib/auth.js";
import { createServer as createHttpServer } from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------------------
// Build a route table from the api/ directory, mirroring Vercel's
// file-based routing so the dev server can find the right handler for
// every /api/* path.
// ---------------------------------------------------------------------------
function scanApiRoutes(dir, basePath) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const routes = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const fullPath = path.join(dir, entry.name);
    const segment = basePath ? `${basePath}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      routes.push(...scanApiRoutes(fullPath, segment));
    } else if (entry.isFile() && entry.name.endsWith(".ts")) {
      const stem = entry.name.replace(/\.ts$/, "");
      const urlPath =
        "/api/" + segment.replace(/\.ts$/, "").replace(/\\/g, "/");

      routes.push({
        filePath: fullPath,
        urlPath,
        paramName: /^\[[^.]+\]$/.test(stem) && !stem.startsWith("[...")
          ? stem.replace(/[[\]]/g, "")
          : null,
        isCatchAll: stem.startsWith("[..."),
        depth: (urlPath.match(/\//g) || []).length,
        segmentCount: segment.split("/").length,
      });
    }
  }
  return routes;
}

const apiDir = path.join(__dirname, "api");
const allRoutes = scanApiRoutes(apiDir);

// Separate auth routes - they are handled by better-auth, not by individual
// handler files.
const apiRoutes = allRoutes
  .filter((r) => !r.urlPath.startsWith("/api/auth/"))
  .sort((a, b) => {
    // Most specific routes first: fixed paths before parameterised,
    // longer fixed paths before shorter ones.
    const aScore = a.isCatchAll ? 99 : a.paramName ? a.segmentCount : 0;
    const bScore = b.isCatchAll ? 99 : b.paramName ? b.segmentCount : 0;
    return aScore - bScore || b.depth - a.depth;
  });

function matchRoute(urlPath) {
  const clean = urlPath.replace(/\/+$/, "").split("?")[0];

  for (const route of apiRoutes) {
    if (route.isCatchAll) {
      // Catch-all: remove the catch-all segment and check prefix
      const prefix = route.urlPath.replace(/\/\[\.\.\.[^/]+\]$/, "");
      if (clean.startsWith(prefix)) return route;
    } else if (route.paramName) {
      // Single-param route: first escape all regex special chars in the URL
      // path, then replace the escaped param brackets with a capture group.
      const escapedPath = route.urlPath.replace(
        /[\[\].+?^${}()|/\\]/g,
        "\\$&",
      );
      const pattern = escapedPath.replace(/\\\[([^/]+)\\\]/g, "([^/]+)");
      const regex = new RegExp("^" + pattern + "$");
      if (regex.test(clean)) return route;
    } else if (route.urlPath === clean) {
      return route;
    }
  }
  return null;
}

// Keep a simple import cache so we don't re-compile modules on every request.
const importCache = new Map();

async function loadHandler(filePath) {
  if (!importCache.has(filePath)) {
    // Dynamic import requires a file:// URL on Windows.
    const fileUrl = path.isAbsolute(filePath)
      ? "file://" +
        (process.platform === "win32" ? "/" : "") +
        filePath.replace(/\\/g, "/")
      : filePath;
    const promise = import(fileUrl)
      .then((m) => m.default)
      .catch((err) => {
        // Evict on error so fixing the file and refreshing works
        importCache.delete(filePath);
        throw err;
      });
    importCache.set(filePath, promise);
  }
  return importCache.get(filePath);
}

// ---------------------------------------------------------------------------
// Helper: convert a Node.js IncomingMessage/ServerResponse pair into a
// standardised Request/Response cycle for better-auth.
// ---------------------------------------------------------------------------
async function handleAuth(req, res) {
  const protocol = "http";
  const host = req.headers.host || "localhost";
  const url = new URL(req.url, `${protocol}://${host}`);
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (v === undefined) continue;
    if (Array.isArray(v)) v.forEach((x) => headers.append(k, x));
    else headers.set(k, v);
  }

  const body =
    ["GET", "HEAD"].includes(req.method)
      ? undefined
      : await new Promise((resolve) => {
          const chunks = [];
          req.on("data", (c) => chunks.push(Buffer.from(c)));
          req.on("end", () => resolve(Buffer.concat(chunks)));
        });

  const response = await auth.handler(
    new Request(url.toString(), { method: req.method, headers, body }),
  );

  res.statusCode = response.status;
  response.headers.forEach((v, k) => res.setHeader(k, v));
  const buf = await response.arrayBuffer();
  res.end(Buffer.from(buf));
}

// ---------------------------------------------------------------------------
// Main request handler
// ---------------------------------------------------------------------------
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "spa",
});

const app = (req, res) => {
  const urlPath = req.url.split("?")[0];

  if (urlPath.startsWith("/api/auth/")) {
    // better-auth handles sign-in, callback, session, etc.
    handleAuth(req, res).catch((err) => {
      console.error("Auth handler error:", err);
      res.statusCode = 500;
      res.end(JSON.stringify({ error: "Internal server error" }));
    });
  } else if (urlPath.startsWith("/api/")) {
    // All other API routes: find the matching Vercel-style handler file.
    const route = matchRoute(urlPath);
    if (!route) {
      res.statusCode = 404;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "Not found" }));
      return;
    }

    loadHandler(route.filePath)
      .then((handler) => handler(req, res))
      .catch((err) => {
        console.error(`API handler error for ${urlPath}:`, err);
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            error: err instanceof Error ? err.message : "Internal server error",
          }),
        );
      });
  } else {
    // Static assets / SPA pages - handled by Vite.
    vite.middlewares(req, res);
  }
};

const port = parseInt(process.env.PORT || "8080", 10);
createHttpServer(app).listen(port, () => {
  console.log(`Dev server running at http://localhost:${port}`);

});
