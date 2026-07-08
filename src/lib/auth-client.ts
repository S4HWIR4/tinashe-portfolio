import { createAuthClient } from "better-auth/client";

const envUrl = import.meta.env.VITE_API_URL as string | undefined;

// better-auth's client expects an *origin* as baseURL, not a path.
// If a full URL is provided via env, use it; otherwise fall back to the
// current page origin so requests resolve to `/api/auth/*` correctly.
const baseURL =
  envUrl && /^https?:\/\//i.test(envUrl)
    ? envUrl
    : typeof window !== "undefined"
      ? window.location.origin
      : "";

export const authClient = createAuthClient({
  baseURL,
});
