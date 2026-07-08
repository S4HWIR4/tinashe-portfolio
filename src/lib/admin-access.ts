export const PRIMARY_ADMIN_EMAIL = "dev.sahwira@gmail.com";

export const ALLOWED_ADMIN_EMAILS = [PRIMARY_ADMIN_EMAIL] as const;

export function normalizeEmail(email: string | null | undefined) {
  return email?.trim().toLowerCase() ?? "";
}

export function isAllowedAdminEmail(email: string | null | undefined) {
  const normalized = normalizeEmail(email);
  return ALLOWED_ADMIN_EMAILS.some((allowedEmail) => allowedEmail === normalized);
}
