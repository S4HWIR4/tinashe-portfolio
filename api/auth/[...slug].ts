import type { IncomingMessage, ServerResponse } from "http";
import { auth } from "../../src/lib/auth.ts";

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const protocol = process.env.VERCEL ? "https" : "http";
  const host = req.headers.host || "localhost";
  const url = new URL(req.url!, `${protocol}://${host}`);

  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) value.forEach((v) => headers.append(key, v));
    else headers.set(key, value);
  }

  const body = ["GET", "HEAD"].includes(req.method || "GET") ? undefined : await readBodyBuffer(req);

  const request = new Request(url.toString(), {
    method: req.method,
    headers,
    body,
  });

  const response = await auth.handler(request);

  res.statusCode = response.status;
  response.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });
  const responseBody = await response.arrayBuffer();
  res.end(Buffer.from(responseBody));
}

function readBodyBuffer(req: IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}
