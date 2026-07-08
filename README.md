# Tinashe Marufu Portfolio

Personal portfolio site built with `React` + `Vite`, deployed on `Vercel`, with a serverless backend powered by `Vercel Functions`, `Turso`, `Drizzle`, `Better Auth`, and `Vercel Blob`.

## Stack

- Frontend: `React`, `TypeScript`, `Vite`, `Tailwind`, `TanStack Query`
- Database: `Turso` via `Drizzle ORM`
- Auth: `Better Auth` with Google OAuth only
- File storage: `Vercel Blob` (private store served through `/api/blob/*`)
- Deployment: `Vercel`
- Testing: `Vitest`

## Environment variables

Create a `.env` file for local development with the values you need:

```env
TURSO_DATABASE_URL=file:./local.db
# TURSO_AUTH_TOKEN=...               # required for remote Turso only

BETTER_AUTH_SECRET=replace-me
BETTER_AUTH_URL=http://localhost:8080
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

BLOB_READ_WRITE_TOKEN=...
```

## Local development

```bash
npm install
npm run db:migrate
npm run dev
```

The app runs on `http://localhost:8080`.

## Useful scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — production build
- `npm run test` — run the test suite
- `npm run db:migrate` — apply Drizzle migrations
- `npm run db:generate` — generate a new Drizzle migration
- `npm run db:seed` — seed the local database
- `npm run db:studio` — open Drizzle Studio

## Admin auth

Admin authentication is Google-only and locked to a single approved account configured server-side.

Non-approved Google accounts are blocked during sign-in and cannot create admin sessions.

If you need to re-assert the admin role for the approved account after it has signed in once, you can run:

```bash
TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... npx tsx scripts/grant-admin.ts
```

## Contact form protection

The public inquiry endpoint uses multiple layers of protection:

- hidden honeypot field
- client-side email/message validation
- server-side validation and length limits
- minimum form-fill time check to catch obvious bots
- per-IP throttling in the API runtime
- per-email rate limiting and duplicate-message blocking in Turso

## Deployment notes

For production on Vercel, configure the same environment variables in the Vercel project settings, using your remote `Turso` database and Google OAuth credentials.
