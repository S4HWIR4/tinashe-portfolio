// Grant admin role to the single approved account.
// The user must have signed in at least once so Better Auth has created their record.
// Usage:
//   TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... npx tsx scripts/grant-admin.ts
//   TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... npx tsx scripts/grant-admin.ts approved@example.com
import { randomUUID } from "crypto";
import { createClient } from "@libsql/client";
import { PRIMARY_ADMIN_EMAIL, normalizeEmail } from "../src/lib/admin-access";

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;
const requestedEmail = normalizeEmail(process.argv[2]);
const email = requestedEmail || PRIMARY_ADMIN_EMAIL;

if (!url) {
  console.error("TURSO_DATABASE_URL is required");
  process.exit(1);
}
if (requestedEmail && email !== PRIMARY_ADMIN_EMAIL) {
  console.error("Admin access is locked to the single approved Google account.");
  process.exit(1);
}

const client = createClient({ url, authToken });

async function main() {
  const userResult = await client.execute({
    sql: "SELECT id FROM user WHERE email = ?",
    args: [email],
  });

  if (userResult.rows.length === 0) {
    console.error("Approved admin user not found. Ask them to sign in with Google first.");
    process.exit(1);
  }

  const userId = userResult.rows[0].id as string;

  await client.execute({
    sql: "INSERT OR IGNORE INTO user_roles (id, user_id, role) VALUES (?, ?, 'admin')",
    args: [randomUUID(), userId],
  });

  console.log("Granted admin role to the approved account.");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
