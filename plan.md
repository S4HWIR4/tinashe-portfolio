## Overview

Add a full admin panel backed by Turso + Vercel Functions to manage every dynamic part of the Mudenga site, plus inquiry capture, site visit analytics, and a refreshed logo mark with orange + dark green stripes.

## 1. Logo update (site-wide)

Modify the 8×8 "M" mark in `Navbar.tsx` and `Footer.tsx` so the right edge has two vertical stripes, each ~20% of the box width:
- Inner stripe (at 60–80% width): brand orange (existing `--accent`)
- Outer stripe (at 80–100% width): dark green `#006400`
- The "M" letter sits in the remaining left 60% on the black/white square

```text
┌──────────────────┐
│        │ OR │ GR │   OR = orange, GR = #006400
│   M    │    │    │
│        │    │    │
└──────────────────┘
   60%    20%   20%
```

Add a `--brand-green: 120 100% 20%` token to `index.css` so it's reusable. Apply the same treatment in the Navbar, Footer, and any future favicon use. (Favicon SVG update optional but included.)

## 2. Backend: Lovable Cloud schema

Enable Lovable Cloud and create these tables (all with RLS):

- **profiles** — id (FK auth.users), full_name, avatar_url, created_at
- **user_roles** — id, user_id, role (enum: `admin`, `editor`) — separate table per security best practice, with a `has_role()` SECURITY DEFINER function
- **projects** — slug, client, industry, title, tagline, metric, year, duration, team, services[], stack[], summary, challenge, approach[], outcome, quote_text, quote_author, quote_role, next_slug, cover_image, published, sort_order, timestamps
- **packages** — slug, name, tagline, price, cadence, duration, best_for, features[], highlight, sort_order
- **service_areas** — name, description, outcomes[], sort_order
- **process_steps** — n, title, week, body, sort_order
- **testimonials** — quote, author, role, company, avatar_url, featured, sort_order
- **trusted_brands** — name, logo_url, website_url, sort_order, visible
- **inquiries** — name, email, company, message, source (hero/cta/contact), status (new/contacted/archived), created_at
- **site_visits** — path, referrer, user_agent, country (optional), session_id, created_at
- **site_settings** — key/value JSON store for hero copy, CTA copy, contact emails, marquee text, SEO meta

RLS: public `SELECT` on published content (projects.published=true, brands.visible=true, etc.); inquiries allow public `INSERT` only; everything else admin-only via `has_role(auth.uid(), 'admin')`.

Storage: a public `media` bucket for logos, project cover images, testimonial avatars.

## 3. Auth

Email + password sign-in (defaulting to Lovable Cloud). First user that signs up is auto-promoted to `admin` via a trigger; subsequent users default to no role. Routes:
- `/admin/login` — sign-in page
- `/admin/*` — protected layout that redirects to login if not admin

No public sign-up UI — admins are added by other admins from inside the panel.

## 4. Site visit tracking

Lightweight `useEffect` in `Index.tsx` and other public pages that POSTs `{ path, referrer }` to a public-insert table. Session ID stored in `sessionStorage` to dedupe within a session. Bots filtered by user-agent on read.

## 5. Inquiry capture

Replace the static forms in `CTA.tsx` (and add one to `ProjectDetail.tsx`) with a real submit handler that inserts into `inquiries`. Show success/error toast. Add zod validation (name optional, email required, message 10–1000 chars). Tag each submission with `source`.

## 6. Admin panel structure

New layout at `src/pages/admin/` using a Shadcn sidebar:

```text
/admin                  Dashboard (KPIs + recent activity)
/admin/inquiries        Inbox: list, view, mark contacted/archived
/admin/analytics        Visits over time, top pages, top referrers
/admin/projects         List + Create/Edit (full case study editor)
/admin/packages         Pricing packages CRUD
/admin/services         Service areas CRUD
/admin/process          Process steps CRUD
/admin/testimonials     Voices CRUD with featured toggle
/admin/brands           "Trusted by" brands CRUD with logo upload
/admin/settings         Hero/CTA copy, contact info, SEO defaults
/admin/team             Admin users + roles management
```

Dashboard cards:
- Total visits (7d / 30d / all-time) with sparkline
- New inquiries (unread count)
- Published projects count
- Quick links to recent inquiries

Project editor: tabbed form (Overview · Story · Metrics · Stack · Quote · SEO), array fields with add/remove rows, image upload, draft/published toggle, drag-to-reorder list.

All list views: search, sort, pagination, inline status toggle, delete with confirm.

## 7. Wire public site to live data

Replace static imports from `src/data/projects.ts`, `src/data/packages.ts`, and the hardcoded arrays in `Process.tsx`, `Marquee.tsx`, `Testimonial.tsx` with React Query hooks fetching from the app API backed by Turso. Keep the static files as seed data — run a one-time seed insert so the site looks identical on first load.

## 8. Suggested additions you didn't mention

I recommend including these in the CMS — let me know if you want to skip any:

- **Site settings / global copy** — hero headline, CTA text, contact email, social links, footer tagline (so you can edit without code)
- **SEO metadata per page + per project** — title, description, OG image
- **Marquee brands ARE the "trusted teams"** — same table powers both, so this is already covered
- **Blog/Insights** — the footer links to "Insights" and "Engineering blog" which currently go nowhere; recommend adding a `posts` table + `/insights` index + `/insights/:slug` page
- **Team members page** — a `team_members` table (name, role, bio, avatar, social) for an "About" / "Company" section
- **FAQs** — reusable FAQ entries shown on Services and Project pages
- **Audit log** — track admin actions (who edited what, when) for accountability
- **Admin-side image library** — browse/reuse uploaded media instead of re-uploading

## Technical Details

- Auth: Lovable Cloud email/password; `onAuthStateChange` listener set up before `getSession()`; admin guard via `has_role()` RPC
- Roles in dedicated `user_roles` table with `app_role` enum and SECURITY DEFINER `has_role()` function (avoids recursive RLS)
- Forms: react-hook-form + zod resolvers; existing Shadcn form components
- Data fetching: `@tanstack/react-query` with optimistic updates on admin mutations
- Image uploads: Vercel Blob storage, served through `/api/blob/*`
- Charts: existing `recharts` (already in shadcn chart) for analytics sparklines and bar charts
- Drag reorder: `@dnd-kit/core` (small, used only in admin)
- Visit tracking is fire-and-forget; failures never block render
- Inquiry inserts use a public RLS policy with rate limiting via a simple per-IP debounce on the client

## Out of scope (ask if you want them)

- Email notifications on new inquiry (would need a Resend/SMTP integration)
- Public user accounts / customer portal
- Multi-language CMS
- Scheduled publishing
