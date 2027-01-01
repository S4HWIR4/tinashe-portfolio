import { del, put } from "@vercel/blob";

// Public blob store - images served directly from CDN
// No proxy needed - URLs are publicly accessible

export async function uploadImage(
  file: Blob,
  folder: string,
  options?: { contentType?: string }
) {
  const ext =
    options?.contentType?.split("/").pop() ||
    (file.type ? file.type.split("/").pop() : "bin");
  const pathname = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`;

  const blob = await put(pathname, file, {
    access: "public",
    contentType: options?.contentType ?? file.type,
    addRandomSuffix: false,
  });

  // Return the direct public URL
  return blob.url;
}

export async function deleteImage(url: string) {
  // Extract pathname from public URL
  try {
    const parsed = new URL(url);
    if (parsed.hostname.endsWith(".public.blob.vercel-storage.com")) {
      const pathname = decodeURIComponent(parsed.pathname.replace(/^\//, ""));
      await del(pathname);
    }
  } catch {
    // Not a valid URL, ignore
  }
}

export function isPublicBlobUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.hostname.endsWith(".public.blob.vercel-storage.com");
  } catch {
    return false;
  }
}
