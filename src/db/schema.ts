import { sqliteTable, text, integer, unique, index } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

const id = text("id")
  .primaryKey()
  .$defaultFn(() => crypto.randomUUID());

const timestamps = {
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .default(sql`(unixepoch() * 1000)`),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .default(sql`(unixepoch() * 1000)`),
};

const authTimestamps = {
  createdAt: integer("createdAt", { mode: "timestamp_ms" })
    .notNull()
    .default(sql`(unixepoch() * 1000)`),
  updatedAt: integer("updatedAt", { mode: "timestamp_ms" })
    .notNull()
    .default(sql`(unixepoch() * 1000)`),
};

export const user = sqliteTable("user", {
  id,
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("emailVerified", { mode: "boolean" }).notNull().default(false),
  image: text("image"),
  ...authTimestamps,
});

export const session = sqliteTable(
  "session",
  {
    id,
    expiresAt: integer("expiresAt", { mode: "timestamp_ms" }).notNull(),
    token: text("token").notNull().unique(),
    ipAddress: text("ipAddress"),
    userAgent: text("userAgent"),
    userId: text("userId")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    ...authTimestamps,
  },
  (t) => [index("session_user_id_idx").on(t.userId)]
);

export const account = sqliteTable(
  "account",
  {
    id,
    accountId: text("accountId").notNull(),
    providerId: text("providerId").notNull(),
    userId: text("userId")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("accessToken"),
    refreshToken: text("refreshToken"),
    idToken: text("idToken"),
    accessTokenExpiresAt: integer("accessTokenExpiresAt", { mode: "timestamp_ms" }),
    refreshTokenExpiresAt: integer("refreshTokenExpiresAt", { mode: "timestamp_ms" }),
    scope: text("scope"),
    password: text("password"),
    ...authTimestamps,
  },
  (t) => [
    index("account_user_id_idx").on(t.userId),
    unique("account_provider_account_unique").on(t.providerId, t.accountId),
  ]
);

export const verification = sqliteTable(
  "verification",
  {
    id,
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: integer("expiresAt", { mode: "timestamp_ms" }).notNull(),
    ...authTimestamps,
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)]
);

export const aboutHighlights = sqliteTable("about_highlights", {
  id,
  label: text("label").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  visible: integer("visible", { mode: "boolean" }).notNull().default(true),
  ...timestamps,
});

export const certifications = sqliteTable("certifications", {
  id,
  title: text("title").notNull(),
  issuer: text("issuer").notNull(),
  yearRange: text("year_range"),
  status: text("status"),
  sortOrder: integer("sort_order").notNull().default(0),
  visible: integer("visible", { mode: "boolean" }).notNull().default(true),
  ...timestamps,
});

export const education = sqliteTable("education", {
  id,
  qualification: text("qualification").notNull(),
  institution: text("institution").notNull(),
  period: text("period"),
  description: text("description"),
  sortOrder: integer("sort_order").notNull().default(0),
  visible: integer("visible", { mode: "boolean" }).notNull().default(true),
  ...timestamps,
});

export const experiences = sqliteTable("experiences", {
  id,
  role: text("role").notNull(),
  company: text("company").notNull(),
  period: text("period"),
  description: text("description"),
  sortOrder: integer("sort_order").notNull().default(0),
  visible: integer("visible", { mode: "boolean" }).notNull().default(true),
  ...timestamps,
});

export const inquiries = sqliteTable(
  "inquiries",
  {
    id,
    name: text("name"),
    email: text("email").notNull(),
    company: text("company"),
    message: text("message").notNull(),
    status: text("status").notNull().default("new"),
    source: text("source"),
    notes: text("notes"),
    ...timestamps,
  },
  (t) => [
    index("inquiries_email_created_at_idx").on(t.email, t.createdAt),
    index("inquiries_status_created_at_idx").on(t.status, t.createdAt),
  ]
);

export const packages = sqliteTable(
  "packages",
  {
    id,
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    tagline: text("tagline"),
    price: text("price"),
    cadence: text("cadence"),
    duration: text("duration"),
    bestFor: text("best_for"),
    features: text("features").notNull().default("[]"),
    highlight: integer("highlight", { mode: "boolean" }).notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    visible: integer("visible", { mode: "boolean" }).notNull().default(true),
    ...timestamps,
  }
);

export const processSteps = sqliteTable("process_steps", {
  id,
  stepNumber: text("step_number").notNull(),
  title: text("title").notNull(),
  body: text("body"),
  week: text("week"),
  sortOrder: integer("sort_order").notNull().default(0),
  visible: integer("visible", { mode: "boolean" }).notNull().default(true),
  ...timestamps,
});

export const projects = sqliteTable(
  "projects",
  {
    id,
    slug: text("slug").notNull().unique(),
    client: text("client").notNull(),
    title: text("title").notNull(),
    tagline: text("tagline"),
    summary: text("summary"),
    challenge: text("challenge"),
    outcome: text("outcome"),
    approach: text("approach").notNull().default("[]"),
    services: text("services").notNull().default("[]"),
    stack: text("stack").notNull().default("[]"),
    year: text("year"),
    duration: text("duration"),
    team: text("team"),
    industry: text("industry"),
    coverImage: text("cover_image"),
    projectUrl: text("project_url"),
    metric: text("metric"),
    metrics: text("metrics").default("{}"),
    quoteText: text("quote_text"),
    quoteAuthor: text("quote_author"),
    quoteRole: text("quote_role"),
    nextSlug: text("next_slug"),
    published: integer("published", { mode: "boolean" }).notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  }
);

export const serviceAreas = sqliteTable("service_areas", {
  id,
  name: text("name").notNull(),
  description: text("description"),
  outcomes: text("outcomes").notNull().default("[]"),
  sortOrder: integer("sort_order").notNull().default(0),
  visible: integer("visible", { mode: "boolean" }).notNull().default(true),
  ...timestamps,
});

export const siteSettings = sqliteTable("site_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull().default("{}"),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .default(sql`(unixepoch() * 1000)`),
});

export const siteVisits = sqliteTable(
  "site_visits",
  {
    id,
    path: text("path").notNull(),
    referrer: text("referrer"),
    userAgent: text("user_agent"),
    sessionId: text("session_id"),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .notNull()
      .default(sql`(unixepoch() * 1000)`),
  },
  (t) => [index("site_visits_created_at_idx").on(t.createdAt)]
);

export const skills = sqliteTable(
  "skills",
  {
    id,
    name: text("name").notNull().unique(),
    percent: integer("percent").notNull().default(0),
    iconUrl: text("icon_url"),
    sortOrder: integer("sort_order").notNull().default(0),
    visible: integer("visible", { mode: "boolean" }).notNull().default(true),
    ...timestamps,
  }
);

export const teamMembers = sqliteTable("team_members", {
  id,
  name: text("name").notNull(),
  role: text("role"),
  bio: text("bio"),
  avatarUrl: text("avatar_url"),
  githubUrl: text("github_url"),
  linkedinUrl: text("linkedin_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  visible: integer("visible", { mode: "boolean" }).notNull().default(true),
  ...timestamps,
});

export const testimonials = sqliteTable("testimonials", {
  id,
  author: text("author").notNull(),
  role: text("role"),
  company: text("company"),
  quote: text("quote").notNull(),
  avatarUrl: text("avatar_url"),
  featured: integer("featured", { mode: "boolean" }).notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  visible: integer("visible", { mode: "boolean" }).notNull().default(true),
  ...timestamps,
});

export const trustedBrands = sqliteTable("trusted_brands", {
  id,
  name: text("name").notNull(),
  logoUrl: text("logo_url"),
  websiteUrl: text("website_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  visible: integer("visible", { mode: "boolean" }).notNull().default(true),
  ...timestamps,
});

export const userRoles = sqliteTable(
  "user_roles",
  {
    id,
    userId: text("user_id").notNull(),
    role: text("role").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .notNull()
      .default(sql`(unixepoch() * 1000)`),
  },
  (t) => [unique("user_roles_user_role_unique").on(t.userId, t.role)]
);

// Re-export under snake_case names for easier dynamic table lookup
export const tableMap = {
  about_highlights: aboutHighlights,
  certifications,
  education,
  experiences,
  inquiries,
  packages,
  process_steps: processSteps,
  projects,
  service_areas: serviceAreas,
  site_settings: siteSettings,
  site_visits: siteVisits,
  skills,
  team_members: teamMembers,
  testimonials,
  trusted_brands: trustedBrands,
  user_roles: userRoles,
} as const;

export type TableName = keyof typeof tableMap;

export const adminTables: TableName[] = [
  "about_highlights",
  "certifications",
  "education",
  "experiences",
  "packages",
  "process_steps",
  "projects",
  "service_areas",
  "skills",
  "team_members",
  "testimonials",
  "trusted_brands",
];
