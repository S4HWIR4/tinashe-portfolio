import { get } from "@vercel/blob";
import { ApiError, error, type ApiRequest, type ApiResponse } from "./api.js";

function getBlobPath(req: ApiRequest) {
  const rawUrl = req.url ?? "";
  const pathname = rawUrl.split("?")[0] ?? "";
  const prefix = "/api/blob/";

  if (pathname === "/api/blob-legacy") {
    const legacyPath = new URL(rawUrl, "https://local.invalid").searchParams.get("path");
    const decodedPath = legacyPath ? decodeURIComponent(legacyPath) : "";
    if (!decodedPath) {
      throw new ApiError("Blob path required", 400);
    }
    return decodedPath;
  }

  if (!pathname.startsWith(prefix)) {
    throw new ApiError("Invalid blob path", 400);
  }

  const blobPath = decodeURIComponent(pathname.slice(prefix.length));
  if (!blobPath) {
    throw new ApiError("Blob path required", 400);
  }

  return blobPath;
}

async function sendBlob(req: ApiRequest, res: ApiResponse) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    throw new ApiError("BLOB_READ_WRITE_TOKEN is required", 500);
  }

  const blobPath = getBlobPath(req);
  const result = await get(blobPath, {
    access: "private",
    token,
  });

  if (!result) {
    throw new ApiError("Not found", 404);
  }

  res.statusCode = result.statusCode;
  if (result.blob.contentType) {
    res.setHeader("Content-Type", result.blob.contentType);
  }
  if (result.blob.cacheControl) {
    res.setHeader("Cache-Control", result.blob.cacheControl);
  }
  if (result.blob.contentDisposition) {
    res.setHeader("Content-Disposition", result.blob.contentDisposition);
  }
  if (result.blob.etag) {
    res.setHeader("ETag", result.blob.etag);
  }

  if (req.method === "HEAD" || !result.stream) {
    res.end();
    return;
  }

  const arrayBuffer = await new Response(result.stream).arrayBuffer();
  res.end(Buffer.from(arrayBuffer));
}

export async function handleBlobRequest(req: ApiRequest, res: ApiResponse) {
  if (!["GET", "HEAD"].includes(req.method ?? "GET")) {
    res.statusCode = 405;
    res.setHeader("Allow", "GET, HEAD");
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }

  try {
    await sendBlob(req, res);
  } catch (err) {
    if (err instanceof ApiError) {
      error(res, err.message, err.status);
      return;
    }

    console.error(err);
    error(res, err instanceof Error ? err.message : "Internal server error", 500);
  }
}
