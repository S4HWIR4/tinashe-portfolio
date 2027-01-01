import { methodRouter, ApiError, requireAdmin, getSession, json, ensureAdminRole, type ApiRequest, type ApiResponse } from "../../src/lib/api.js";
import {
  listTable,
  createRecord,
  getRecord,
  updateRecord,
  deleteRecord,
  toggleVisible,
  getSetting,
  updateSetting,
  listInquiries,
  updateInquiryStatus,
  deleteInquiry,
  listAdmins,
  grantAdmin,
  revokeAdmin,
  getAnalytics,
} from "../../src/lib/admin-routes.js";
import { uploadImage } from "../../src/lib/blob.js";

const MAX_UPLOAD_SIZE = 5 * 1024 * 1024;

// Admin tables that support CRUD
const crudTables = [
  "about-highlights",
  "certifications",
  "education",
  "experiences",
  "packages",
  "process-steps",
  "projects",
  "service-areas",
  "skills",
  "team-members",
  "testimonials",
  "trusted-brands",
];

function readBuffer(req: ApiRequest): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

// Upload handler
async function handleUpload(req: ApiRequest, res: ApiResponse) {
  await requireAdmin(req);
  const contentType = req.headers["content-type"] || "";
  if (!contentType.includes("multipart/form-data")) {
    throw new ApiError("Expected multipart/form-data", 400);
  }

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

// Me handler
async function handleMe(req: ApiRequest, res: ApiResponse) {
  const session = await getSession(req);
  if (!session) throw new ApiError("Unauthorized", 401);

  const admin = await ensureAdminRole(session.user.id);
  json(res, {
    admin,
    user: {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      image: session.user.image,
    },
  });
}

// Main admin router
async function adminRouter(req: ApiRequest, res: ApiResponse) {
  const path = req.url?.split("?")[0] || "";
  const segments = path.split("/").filter(Boolean);

  // Remove 'api' and 'admin' from segments
  const adminSegments = segments.slice(2);

  if (adminSegments.length === 0) {
    throw new ApiError("Not found", 404);
  }

  const resource = adminSegments[0];
  const id = adminSegments[1];
  const action = adminSegments[2];

  // Handle special routes
  if (resource === "upload") {
    return handleUpload(req, res);
  }

  if (resource === "me") {
    return handleMe(req, res);
  }

  if (resource === "analytics") {
    return getAnalytics(req, res);
  }

  // Handle settings
  if (resource === "settings") {
    if (id) {
      if (req.method === "GET") {
        return getSetting(req, res);
      }
      if (req.method === "PUT" || req.method === "PATCH") {
        return updateSetting(req, res);
      }
    }
    throw new ApiError("Settings key required", 400);
  }

  // Handle inquiries (special case - no create, only list/update/delete)
  if (resource === "inquiries") {
    if (!id) {
      if (req.method === "GET") {
        return listInquiries(req, res);
      }
      throw new ApiError("Method not allowed", 405);
    }
    if (req.method === "PUT" || req.method === "PATCH") {
      return updateInquiryStatus(req, res);
    }
    if (req.method === "DELETE") {
      return deleteInquiry(req, res);
    }
    throw new ApiError("Method not allowed", 405);
  }

  // Handle team (admin roles)
  if (resource === "team") {
    if (!id) {
      if (req.method === "GET") {
        return listAdmins(req, res);
      }
      if (req.method === "POST") {
        return grantAdmin(req, res);
      }
      throw new ApiError("Method not allowed", 405);
    }
    if (req.method === "DELETE") {
      return revokeAdmin(req, res);
    }
    throw new ApiError("Method not allowed", 405);
  }

  // Handle team-members (regular CRUD)
  // Handle CRUD tables
  if (crudTables.includes(resource)) {
    if (!id) {
      if (req.method === "GET") {
        return listTable(req, res);
      }
      if (req.method === "POST") {
        return createRecord(req, res);
      }
      throw new ApiError("Method not allowed", 405);
    }

    // Handle visibility toggle
    if (action === "visible") {
      if (req.method === "PUT" || req.method === "PATCH" || req.method === "POST") {
        return toggleVisible(req, res);
      }
      throw new ApiError("Method not allowed", 405);
    }

    // Regular CRUD operations on specific ID
    if (req.method === "GET") {
      return getRecord(req, res);
    }
    if (req.method === "PUT" || req.method === "PATCH") {
      return updateRecord(req, res);
    }
    if (req.method === "DELETE") {
      return deleteRecord(req, res);
    }
    throw new ApiError("Method not allowed", 405);
  }

  throw new ApiError("Not found", 404);
}

export default methodRouter({
  GET: adminRouter,
  POST: adminRouter,
  PUT: adminRouter,
  PATCH: adminRouter,
  DELETE: adminRouter,
});
