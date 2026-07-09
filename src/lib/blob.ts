import { del, put } from "@vercel/blob";

function toBlobProxyUrl(pathname: string) {
  return `/api/blob/${encodeURIComponent(pathname)}`;
}

function extractBlobPath(url: string) {
  if (!url) return null;

  if (url.startsWith("/api/blob/")) {
    return decodeURIComponent(url.slice("/api/blob/".length));
  }

  try {
    const parsed = new URL(url);
    if (parsed.hostname.endsWith(".blob.vercel-storage.com")) {
      return decodeURIComponent(parsed.pathname.replace(/^\//, ""));
    }
  } catch {
    return null;
  }

  return null;
}

export async function uploadImage(
  file: Blob,
  folder: string,
  options?: { access?: "public" | "private"; contentType?: string }
) {
  const ext =
    options?.contentType?.split("/").pop() ||
    (file.type ? file.type.split("/").pop() : "bin");
  const pathname = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`;

  const blob = await put(pathname, file, {
    access: "private",
    contentType: options?.contentType ?? file.type,
    addRandomSuffix: false,
  });

  return toBlobProxyUrl(blob.pathname);
}

export async function deleteImage(url: string) {
  const pathname = extractBlobPath(url);
  if (!pathname) return;
  await del(pathname);
}

function normalizeBlobProxyUrl(url: string) {
  if (!url.startsWith("/api/blob/")) return url;
  const pathname = extractBlobPath(url);
  return pathname ? toBlobProxyUrl(pathname) : url;
}

export { extractBlobPath, normalizeBlobProxyUrl, toBlobProxyUrl };
