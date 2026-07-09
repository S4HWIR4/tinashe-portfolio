import { APIError, betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { eq } from "drizzle-orm";
import { db } from "../db/client.js";
import { user, session, account, verification } from "../db/schema.js";
import { isAllowedAdminEmail, normalizeEmail } from "./admin-access.js";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema: { user, session, account, verification },
  }),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins: process.env.BETTER_AUTH_URL ? [process.env.BETTER_AUTH_URL] : ["http://localhost:8080"],
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  databaseHooks: {
    user: {
      create: {
        async before(nextUser) {
          const email = normalizeEmail(nextUser.email);

          if (!isAllowedAdminEmail(email)) {
            throw APIError.from("FORBIDDEN", {
              code: "ADMIN_SIGN_IN_NOT_ALLOWED",
              message: "This Google account is not allowed to access the admin.",
            });
          }

          return {
            data: {
              ...nextUser,
              email,
            },
          };
        },
      },
    },
    session: {
      create: {
        async before(nextSession) {
          const [authUser] = await db
            .select({ email: user.email })
            .from(user)
            .where(eq(user.id, nextSession.userId))
            .limit(1);

          if (!authUser || !isAllowedAdminEmail(authUser.email)) {
            throw APIError.from("FORBIDDEN", {
              code: "ADMIN_SIGN_IN_NOT_ALLOWED",
              message: "This Google account is not allowed to access the admin.",
            });
          }
        },
      },
    },
  },
  advanced: {
    database: {
      generateId: false, // use UUIDs from schema
    },
  },
});
