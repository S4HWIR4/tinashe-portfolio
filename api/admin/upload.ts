import { methodRouter, ApiError, requireAdmin, type ApiRequest, type ApiResponse, json } from "../../src/lib/api.js";
import { uploadImage } from "../../src/lib/blob.js";

const MAX_UPLOAD_SIZE = 5 * 1024 * 1024;

async function upload(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const contentType = req.headers["content-type"] || "";
  if (!contentType.includes("multipart/form-data")) {
    throw new ApiError("Expected multipart/form-data", 400);
  }

  // Parse multipart body manually (no middleware on Vercel bare functions)
  const boundary = contentType.split("boundary=")[1];
  if (!boundary) throw new ApiError("Missing boundary", 400);

  const buffer = await readBuffer(req);
  if (buffer.length > MAX_UPLOAD_SIZE) {
    throw new ApiError("File too large", 413);
  }

  const text = buffer.toString("binary");

  const folderMatch = text.match(/name="folder"\r\n\r\n([^\r\n]+)/);
  const folder = folderMatch?.[1] || "uploads";

  const fileMatch = text.match(/name="file"; filename="([^"]+)"\r\nContent-Type: ([^\r\n]+)\r\n\r\n([\s\S]*?)\r\n--/);
  if (!fileMatch) throw new ApiError("No file provided", 400);

  const [, filename, fileType, fileBody] = fileMatch;
  if (!fileType.startsWith("image/")) {
    throw new ApiError("Only image uploads are supported", 400);
  }

  const fileBuffer = Buffer.from(fileBody, "binary");
  const blob = new Blob([fileBuffer], { type: fileType });

  const url = await uploadImage(blob, folder, { contentType: fileType });
  json(res, { url, filename });
}

function readBuffer(req: ApiRequest): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

export default methodRouter({
  POST: upload,
});
