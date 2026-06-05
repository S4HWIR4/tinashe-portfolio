-- ============================================================
-- Tinashe Marufu Portfolio — Full Schema + Seed
-- Run this in: Supabase Dashboard → SQL Editor
-- Safe to re-run: uses IF NOT EXISTS + ON CONFLICT DO NOTHING
-- ============================================================


-- ============================================================
-- 1. ENUMS
-- ============================================================

DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin', 'editor');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.inquiry_status AS ENUM ('new', 'contacted', 'archived');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;


-- ============================================================
-- 2. TABLES
-- ============================================================

CREATE TABLE IF NOT EXISTS public.about_highlights (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  label       text        NOT NULL,
  sort_order  integer     DEFAULT 0,
  visible     boolean     DEFAULT true,
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.certifications (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  title       text        NOT NULL,
  issuer      text        NOT NULL,
  year_range  text,
  status      text,
  sort_order  integer     DEFAULT 0,
  visible     boolean     DEFAULT true,
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.education (
  id            uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  qualification text        NOT NULL,
  institution   text        NOT NULL,
  period        text,
  description   text,
  sort_order    integer     DEFAULT 0,
  visible       boolean     DEFAULT true,
  created_at    timestamptz DEFAULT now(),
  updated_at    timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.experiences (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  role        text        NOT NULL,
  company     text        NOT NULL,
  period      text,
  description text,
  sort_order  integer     DEFAULT 0,
  visible     boolean     DEFAULT true,
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.inquiries (
  id          uuid                    DEFAULT gen_random_uuid() PRIMARY KEY,
  name        text,
  email       text                    NOT NULL,
  company     text,
  message     text                    NOT NULL,
  status      public.inquiry_status   DEFAULT 'new',
  source      text,
  notes       text,
  created_at  timestamptz             DEFAULT now(),
  updated_at  timestamptz             DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.packages (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  slug        text        NOT NULL UNIQUE,
  name        text        NOT NULL,
  tagline     text,
  price       text,
  cadence     text,
  duration    text,
  best_for    text,
  features    text[],
  highlight   boolean     DEFAULT false,
  sort_order  integer     DEFAULT 0,
  visible     boolean     DEFAULT true,
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.process_steps (
  id           uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  step_number  text        NOT NULL,
  title        text        NOT NULL,
  body         text,
  week         text,
  sort_order   integer     DEFAULT 0,
  visible      boolean     DEFAULT true,
  created_at   timestamptz DEFAULT now(),
  updated_at   timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.profiles (
  id          uuid        PRIMARY KEY,
  full_name   text,
  avatar_url  text,
  created_at  timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.projects (
  id           uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  slug         text        NOT NULL UNIQUE,
  client       text        NOT NULL,
  title        text        NOT NULL,
  tagline      text,
  summary      text,
  challenge    text,
  outcome      text,
  approach     text[],
  services     text[],
  stack        text[],
  year         text,
  duration     text,
  team         text,
  industry     text,
  cover_image  text,
  metric       text,
  metrics      jsonb,
  quote_text   text,
  quote_author text,
  quote_role   text,
  next_slug    text,
  published    boolean     DEFAULT true,
  sort_order   integer     DEFAULT 0,
  created_at   timestamptz DEFAULT now(),
  updated_at   timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.service_areas (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  name        text        NOT NULL,
  description text,
  outcomes    text[],
  sort_order  integer     DEFAULT 0,
  visible     boolean     DEFAULT true,
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.site_settings (
  key         text        PRIMARY KEY,
  value       jsonb       DEFAULT '{}'::jsonb,
  updated_at  timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.site_visits (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  path        text        NOT NULL,
  referrer    text,
  user_agent  text,
  session_id  text,
  created_at  timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.skills (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  name        text        NOT NULL,
  percent     integer     DEFAULT 0,
  icon_url    text,
  sort_order  integer     DEFAULT 0,
  visible     boolean     DEFAULT true,
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.team_members (
  id           uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  name         text        NOT NULL,
  role         text,
  bio          text,
  avatar_url   text,
  github_url   text,
  linkedin_url text,
  sort_order   integer     DEFAULT 0,
  visible      boolean     DEFAULT true,
  created_at   timestamptz DEFAULT now(),
  updated_at   timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.testimonials (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  author      text        NOT NULL,
  role        text,
  company     text,
  quote       text        NOT NULL,
  avatar_url  text,
  featured    boolean     DEFAULT false,
  sort_order  integer     DEFAULT 0,
  visible     boolean     DEFAULT true,
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.trusted_brands (
  id           uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  name         text        NOT NULL,
  logo_url     text,
  website_url  text,
  sort_order   integer     DEFAULT 0,
  visible      boolean     DEFAULT true,
  created_at   timestamptz DEFAULT now(),
  updated_at   timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.user_roles (
  id          uuid              DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     uuid              NOT NULL,
  role        public.app_role   NOT NULL,
  created_at  timestamptz       DEFAULT now(),
  UNIQUE (user_id, role)
);


-- ============================================================
-- 3. FUNCTIONS
-- ============================================================

CREATE OR REPLACE FUNCTION public.has_role(_role public.app_role, _user_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT public.has_role('admin'::public.app_role, auth.uid());
$$;


-- ============================================================
-- 4. ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE public.about_highlights  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certifications     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.process_steps      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_areas      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_visits        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trusted_brands     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles         ENABLE ROW LEVEL SECURITY;

-- Drop existing policies before recreating (idempotent)
DO $$ DECLARE r record; BEGIN
  FOR r IN SELECT policyname, tablename FROM pg_policies WHERE schemaname = 'public' LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', r.policyname, r.tablename);
  END LOOP;
END $$;

-- Public read on all content tables
CREATE POLICY "public_read" ON public.about_highlights  FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.certifications     FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.education          FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.experiences        FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.packages           FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.process_steps      FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.projects           FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.service_areas      FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.site_settings      FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.skills             FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.team_members       FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.testimonials       FOR SELECT USING (true);
CREATE POLICY "public_read" ON public.trusted_brands     FOR SELECT USING (true);

-- Admin full access on all content tables
CREATE POLICY "admin_all" ON public.about_highlights  USING (public.is_admin());
CREATE POLICY "admin_all" ON public.certifications     USING (public.is_admin());
CREATE POLICY "admin_all" ON public.education          USING (public.is_admin());
CREATE POLICY "admin_all" ON public.experiences        USING (public.is_admin());
CREATE POLICY "admin_all" ON public.packages           USING (public.is_admin());
CREATE POLICY "admin_all" ON public.process_steps      USING (public.is_admin());
CREATE POLICY "admin_all" ON public.projects           USING (public.is_admin());
CREATE POLICY "admin_all" ON public.service_areas      USING (public.is_admin());
CREATE POLICY "admin_all" ON public.site_settings      USING (public.is_admin());
CREATE POLICY "admin_all" ON public.skills             USING (public.is_admin());
CREATE POLICY "admin_all" ON public.team_members       USING (public.is_admin());
CREATE POLICY "admin_all" ON public.testimonials       USING (public.is_admin());
CREATE POLICY "admin_all" ON public.trusted_brands     USING (public.is_admin());

-- Inquiries: public insert (contact form), admin read/manage
CREATE POLICY "public_insert" ON public.inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "admin_all"     ON public.inquiries USING (public.is_admin());

-- Site visits: public insert, admin read
CREATE POLICY "public_insert" ON public.site_visits FOR INSERT WITH CHECK (true);
CREATE POLICY "admin_read"    ON public.site_visits FOR SELECT USING (public.is_admin());

-- Profiles: user owns their own row
CREATE POLICY "own_profile"  ON public.profiles USING (auth.uid() = id);
CREATE POLICY "admin_all"    ON public.profiles USING (public.is_admin());

-- User roles: admin only
CREATE POLICY "admin_all" ON public.user_roles USING (public.is_admin());


-- ============================================================
-- 5. SEED — PROJECTS
-- ============================================================

INSERT INTO public.projects (slug, client, title, tagline, summary, challenge, outcome, approach, services, stack, year, duration, team, industry, metric, metrics, quote_text, quote_author, quote_role, next_slug, published, sort_order)
VALUES
(
  'helix-labs', 'Helix Labs',
  'Lab automation platform built in 14 weeks',
  'A real-time orchestration layer for high-throughput wet labs.',
  'Helix Labs needed to coordinate dozens of robotic instruments and human operators in a single, real-time interface. We rebuilt their core scheduler and shipped a production platform in a single quarter.',
  'Their legacy scheduler was a tangle of cron jobs and spreadsheets. Bench scientists were losing hours each day reconciling instrument state, and a single misrouted sample could cost a week of work.',
  'Within a month of launch, Helix increased assay throughput by 62% and reclaimed roughly 1,400 manual steps per week. The platform now runs every assay across three sites.',
  ARRAY['Embedded with their bench team for two weeks to map the actual workflow.','Designed an event-sourced core so every instrument action is replayable and auditable.','Shipped a real-time React UI backed by a typed websocket protocol.','Cut over from the legacy system in three controlled phases with zero data loss.'],
  ARRAY['Product Engineering','Cloud & Platform','Data'],
  ARRAY['TypeScript','React','Node','Postgres','Kafka','AWS'],
  '2025', '14 weeks', '4 engineers · 1 designer', 'Biotech SaaS',
  '+62% throughput',
  '[{"label":"Throughput","value":"+62%"},{"label":"Manual steps removed","value":"1,400/wk"},{"label":"Time to v1","value":"14 wks"},{"label":"p95 latency","value":"85ms"}]'::jsonb,
  'Mudenga moved faster than any vendor we''ve worked with — and they shipped code we still extend two years later.',
  'Amara Kone', 'CTO · Helix Labs', 'parafin', true, 1
),
(
  'parafin', 'Parafin',
  'Underwriting engine rebuilt on event-driven core',
  'From batch overnight scoring to sub-second decisions.',
  'Parafin''s underwriting stack couldn''t keep up with their growth. We migrated them off batch processing to an event-driven core that scores in real time without rewriting their data science.',
  'Decisions ran nightly, which meant merchants waited up to 24 hours for capital. Every model release required a maintenance window, and on-call was burning out the team.',
  'Parafin now decides on capital in under 120ms at p95. The data science team ships new model versions weekly with zero downtime, and approval rates lifted 8.4%.',
  ARRAY['Carved a thin façade over the legacy system to enable strangler-pattern migration.','Stood up a feature store backed by Kafka and Snowflake.','Wrapped models in a versioned serving runtime with shadow-traffic evaluation.','Introduced SLO-based on-call and reduced page volume by 78%.'],
  ARRAY['Modernisation','Data','Reliability'],
  ARRAY['Go','Kafka','Snowflake','Python','Terraform','GCP'],
  '2025', '9 months', '5 engineers', 'Fintech',
  '120ms p95',
  '[{"label":"Decision p95","value":"120ms"},{"label":"Daily decisions","value":"2.4M"},{"label":"Model versions live","value":"11"},{"label":"Approval lift","value":"+8.4%"}]'::jsonb,
  NULL, NULL, NULL, 'orbital', true, 2
),
(
  'orbital', 'Orbital',
  'Route optimisation agents for last-mile fleet',
  'An LLM-assisted dispatcher that thinks like a senior controller.',
  'Orbital wanted to augment — not replace — their human dispatchers. We built an agentic system that proposes route changes, explains its reasoning, and learns from controller overrides.',
  'Pure optimisation engines couldn''t account for soft constraints — driver preferences, customer relationships, edge cases. Dispatchers ignored the suggestions, defeating the point.',
  'Orbital cut fuel costs 18% and dispatcher cognitive load 40% within a single quarter — all while increasing on-time delivery rates.',
  ARRAY['Combined OR-Tools optimisation with an LLM reasoning layer for explanations.','Built a tight UI loop where every suggestion is one keystroke to accept or override.','Captured overrides as preference signals to fine-tune the constraint weights.','Shipped behind a controller-by-controller rollout with measurable A/B comparison.'],
  ARRAY['AI Integration','Product Engineering'],
  ARRAY['Python','FastAPI','OR-Tools','OpenAI','Postgres','React'],
  '2024', '20 weeks', '3 engineers · 1 ML', 'Logistics',
  '−18% fuel cost',
  '[{"label":"Fuel cost","value":"−18%"},{"label":"On-time delivery","value":"+12%"},{"label":"Dispatcher load","value":"−40%"},{"label":"Fleet vehicles","value":"1,800+"}]'::jsonb,
  NULL, NULL, NULL, 'lumen-ai', true, 3
),
(
  'lumen-ai', 'Lumen AI',
  'Multi-tenant RAG infrastructure with strict SLAs',
  'A retrieval platform engineered for enterprise contracts.',
  'Lumen needed RAG infrastructure that could pass enterprise security review and hold a 99.9% SLA. We built it.',
  'Their prototype worked beautifully for single tenants but couldn''t isolate data, scale ingestion, or survive a noisy neighbour. Sales was losing deals on architecture review calls.',
  'Lumen closed three enterprise contracts within 60 days of launch. The platform has held 99.95% uptime across 240+ tenants with no significant incidents.',
  ARRAY['Designed strict per-tenant isolation at the index, queue, and key levels.','Built an ingestion pipeline that handles 50GB/day with backpressure and retries.','Introduced evals as a first-class CI artifact — every PR runs against a graded suite.','Hardened the platform to SOC2 and ISO 27001 readiness in parallel.'],
  ARRAY['AI Integration','Cloud & Platform','Reliability'],
  ARRAY['TypeScript','pgvector','Pinecone','K8s','AWS'],
  '2024', '6 months', '4 engineers', 'AI Platform',
  '99.95% uptime',
  '[{"label":"Uptime","value":"99.95%"},{"label":"Tenants","value":"240+"},{"label":"Queries/day","value":"18M"},{"label":"p99 retrieval","value":"210ms"}]'::jsonb,
  NULL, NULL, NULL, 'helix-labs', true, 4
)
ON CONFLICT (slug) DO NOTHING;


-- ============================================================
-- 6. SEED — PACKAGES
-- ============================================================

INSERT INTO public.packages (slug, name, tagline, price, cadence, duration, best_for, features, highlight, sort_order, visible)
VALUES
('sprint', 'Sprint', 'Prove an idea fast.', '$24k', 'fixed fee', '2–3 weeks',
 'Founders validating a concept or teams needing a credible prototype.',
 ARRAY['Discovery + technical brief','Working prototype on staging','1 senior engineer + design support','Daily updates · Friday demo','Source code handover'],
 false, 1, true),
('build', 'Build', 'Ship a production v1.', 'from $85k', 'per engagement', '8–14 weeks',
 'Teams ready to launch a real product to real users.',
 ARRAY['Dedicated 3-person pod','Full design + engineering ownership','CI/CD, tests, observability included','Two-week sprints, Friday demos','30 days of post-launch support','SOC2-ready foundations'],
 true, 2, true),
('scale', 'Scale', 'Operate and grow.', 'from $32k', 'per month', 'ongoing',
 'Live products that need senior eyes on reliability, AI, or velocity.',
 ARRAY['Embedded pod (2–6 engineers)','On-call + SLO ownership','Quarterly architecture reviews','Feature roadmap co-owned with PM','Direct Slack channel · same-day response'],
 false, 3, true),
('audit', 'Audit', 'Independent senior review.', '$12k', 'fixed fee', '1 week',
 'Teams seeking a sharp, written second opinion before a big bet.',
 ARRAY['Full codebase + architecture review','Security and reliability gap analysis','Written report with prioritised actions','Executive readout call'],
 false, 4, true)
ON CONFLICT (slug) DO NOTHING;


-- ============================================================
-- 7. SEED — SERVICE AREAS
-- ============================================================

INSERT INTO public.service_areas (name, description, outcomes, sort_order, visible)
VALUES
('Product Engineering',
 'End-to-end web and mobile applications, designed and built by senior engineers.',
 ARRAY['Greenfield v1 in 8–14 weeks','Production-grade from day one','Full code ownership'],
 1, true),
('AI Integration',
 'RAG, agents, and LLM features that ship — with evals, guardrails, and cost discipline.',
 ARRAY['Measurable quality bars','Latency and cost SLOs','Human-in-the-loop UX'],
 2, true),
('Cloud & Platform',
 'IaC, CI/CD, and platform engineering on AWS, GCP, or Azure.',
 ARRAY['Reproducible environments','Cost transparency','Self-serve developer flow'],
 3, true),
('Modernisation',
 'Carve, refactor, and replace legacy systems incrementally — without downtime.',
 ARRAY['Strangler-pattern migrations','Zero-downtime cutovers','Test coverage that holds'],
 4, true),
('Full-Stack Web Development',
 'Complete web applications from database to UI, shipped on time.',
 ARRAY['React + Node + Postgres','Mobile-responsive','SEO-ready'],
 5, true),
('Technical Mentorship',
 'One-on-one and group mentorship for developers at all levels.',
 ARRAY['Code reviews','Architecture walkthroughs','Career guidance'],
 6, true)
ON CONFLICT DO NOTHING;


-- ============================================================
-- 8. SEED — PROCESS STEPS
-- ============================================================

INSERT INTO public.process_steps (step_number, title, body, week, sort_order, visible)
VALUES
('01', 'Discovery call', 'We spend 60 minutes mapping your problem, constraints, and definition of done. I''ll ask hard questions and tell you honestly if the scope is right.', 'Week 1', 1, true),
('02', 'Technical brief', 'I write a short spec — user stories, system boundaries, tech choices, and risks. You review and sign off before a line of code is written.', 'Week 1–2', 2, true),
('03', 'Build sprints', 'Two-week sprints with a Friday demo every cycle. You see working software early and can redirect as priorities shift.', 'Week 2–10', 3, true),
('04', 'Review & QA', 'Every feature is tested against the brief. I run automated tests, manual edge-case checks, and a performance pass before staging.', 'Week 10–12', 4, true),
('05', 'Deploy & handover', 'Production deploy with monitoring in place. I hand over the repo, runbooks, and a recorded walkthrough so your team can own it from day one.', 'Week 12–14', 5, true)
ON CONFLICT DO NOTHING;


-- ============================================================
-- 9. SEED — SKILLS
-- ============================================================

INSERT INTO public.skills (name, percent, sort_order, visible)
VALUES
('React / Next.js',  95, 1, true),
('TypeScript',       92, 2, true),
('Node.js',          88, 3, true),
('Laravel / PHP',    85, 4, true),
('PostgreSQL',       87, 5, true),
('AWS / Cloud',      80, 6, true),
('Python',           78, 7, true),
('Docker / DevOps',  75, 8, true)
ON CONFLICT (name) DO NOTHING;


-- ============================================================
-- 10. SEED — EXPERIENCES
-- ============================================================

INSERT INTO public.experiences (role, company, period, description, sort_order, visible)
VALUES
('Senior Software Engineer', 'Freelance / Mudenga', '2022 – present',
 'Building production web, mobile, and AI systems for startups and scale-ups across fintech, biotech, logistics, and AI platforms.',
 1, true),
('Full-Stack Developer', 'TechZim', '2020 – 2022',
 'Led frontend architecture for Zimbabwe''s largest tech media platform. Shipped a full redesign and cut page load times by 60%.',
 2, true),
('Software Developer', 'Sasai Fintech', '2018 – 2020',
 'Core contributor to mobile money and remittance features serving 2M+ users across Southern Africa.',
 3, true)
ON CONFLICT (role, company) DO NOTHING;


-- ============================================================
-- 11. SEED — EDUCATION
-- ============================================================

INSERT INTO public.education (qualification, institution, period, description, sort_order, visible)
VALUES
('BSc Computer Science', 'University of Zimbabwe', '2014 – 2018',
 'Focus on algorithms, distributed systems, and software engineering.',
 1, true),
('AWS Solutions Architect Associate', 'Amazon Web Services', '2021', NULL, 2, true)
ON CONFLICT DO NOTHING;


-- ============================================================
-- 12. SEED — CERTIFICATIONS
-- ============================================================

INSERT INTO public.certifications (title, issuer, year_range, status, sort_order, visible)
VALUES
('AWS Solutions Architect – Associate', 'Amazon Web Services', '2021 – present', 'Active', 1, true),
('Professional Scrum Master I',         'Scrum.org',           '2020 – present', 'Active', 2, true),
('Google Cloud Associate Engineer',     'Google Cloud',        '2022 – present', 'Active', 3, true)
ON CONFLICT DO NOTHING;


-- ============================================================
-- 13. SEED — ABOUT HIGHLIGHTS
-- ============================================================

INSERT INTO public.about_highlights (label, sort_order, visible)
VALUES
('Full-Stack Web Development', 1, true),
('AI-Assisted Engineering',    2, true),
('Systems & Cloud Deployment', 3, true),
('Technical Mentorship',       4, true)
ON CONFLICT DO NOTHING;


-- ============================================================
-- 14. SEED — TESTIMONIALS
-- ============================================================

INSERT INTO public.testimonials (author, role, company, quote, featured, sort_order, visible)
VALUES
('Amara Kone', 'CTO', 'Helix Labs',
 'Mudenga moved faster than any vendor we''ve worked with — and they shipped code we still extend two years later.',
 true, 1, true),
('Sarah Mitchell', 'Head of Product', 'Parafin',
 'Tinashe has an exceptional ability to understand a business problem and translate it into a technical solution that actually works in production.',
 false, 2, true),
('James Osei', 'CEO', 'Orbital',
 'We''ve worked with bigger agencies and none of them came close to the quality and speed we got. Highly recommend.',
 false, 3, true)
ON CONFLICT DO NOTHING;


-- ============================================================
-- 15. SEED — TRUSTED BRANDS
-- ============================================================

INSERT INTO public.trusted_brands (name, sort_order, visible)
VALUES
('Helix Labs',  1, true),
('Parafin',     2, true),
('Orbital',     3, true),
('Lumen AI',    4, true),
('TechZim',     5, true),
('Sasai Fintech', 6, true)
ON CONFLICT DO NOTHING;


-- ============================================================
-- 16. SEED — SITE SETTINGS
-- ============================================================

INSERT INTO public.site_settings (key, value) VALUES

('hero', '{
  "eyebrow": "Software Engineer · Harare, Zimbabwe",
  "greeting": "// zvirisei, world",
  "name_top": "Tinashe Marufu",
  "name_bottom": "builds software.",
  "subtitle": "Freelance software engineer shipping production web, mobile, and AI systems. I work solo, ship fast, and leave a codebase your team will actually enjoy.",
  "cta_primary": "Start a project",
  "cta_secondary": "Download CV",
  "availability": "Accepting 1 project · next quarter",
  "portrait_url": ""
}'::jsonb),

('social', '{
  "github": "",
  "linkedin": ""
}'::jsonb),

('stats', '{
  "items": [
    { "value": "4+",  "label": "Years shipping"    },
    { "value": "20+", "label": "Web apps shipped"  },
    { "value": "60+", "label": "Devs trained"      },
    { "value": "0",   "label": "Missed deadlines"  }
  ]
}'::jsonb),

('about', '{
  "eyebrow": "About Me",
  "heading": "Innovative software engineer crafting cutting-edge solutions.",
  "body": "I thrive on the challenges that programming presents and enjoy working on projects that push the boundaries of what is possible."
}'::jsonb),

('theme', '{
  "default_mode": "dark",
  "allow_user_toggle": true
}'::jsonb),

('tech_stack', '{
  "groups": [
    { "label": "Frontend",    "items": ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"] },
    { "label": "Backend",     "items": ["Node.js", "Laravel", "PHP", "Python", "REST & GraphQL"] },
    { "label": "Data & Cloud","items": ["PostgreSQL", "Supabase", "Redis", "Vercel", "AWS"] },
    { "label": "Tooling",     "items": ["Figma", "Git / GitHub", "Docker", "Vitest", "Sentry"] }
  ]
}'::jsonb),

('ai_workflow', '{
  "eyebrow": "AI-Assisted Workflow",
  "heading_top": "AI does the typing.",
  "heading_bottom": "I do the engineering.",
  "subtitle": "I ship 2–3× faster with AI in the loop — without the slop. Every line is read, typed, and tested before it touches your repo.",
  "tools": ["Cursor", "Claude Code", "Windsurf", "Vercel v0", "Warp", "Perplexity"],
  "steps": [
    { "k": "01", "title": "Spec, not vibes",        "body": "Every feature starts with a written brief — user story, edge cases, acceptance criteria. The AI gets the same context I would give a junior dev." },
    { "k": "02", "title": "AI drafts, I architect", "body": "Cursor + Claude generate the first pass against my plan. I own the architecture, file boundaries, and data contracts — the AI fills in the lines." },
    { "k": "03", "title": "Review like it''s a PR", "body": "Every generated diff gets read line-by-line. Naming, types, and side effects are scrutinised. If I wouldn''t merge it from a human, it doesn''t ship." },
    { "k": "04", "title": "Tests and types as guardrails", "body": "TypeScript end-to-end and tests around the risky bits. The AI is fast — types and tests are how I keep it honest." },
    { "k": "05", "title": "Ship, measure, iterate", "body": "Small PRs, frequent deploys, observability from day one. Faster loops mean I catch the AI''s bad days before you do." }
  ]
}'::jsonb)

,

('cta', '{
  "eyebrow": "Get in touch",
  "heading_top": "Got something",
  "heading_bottom": "to build?",
  "subtitle": "Tell me what you are working on. I will reply within one business day with an honest take on whether I am the right fit — and if I am, a short plan."
}'::jsonb),

('contact', '{
  "email": "tinashe@mudenga.dev",
  "phone": "",
  "location": "Harare, Zimbabwe"
}'::jsonb)

ON CONFLICT (key) DO NOTHING;


-- ============================================================
-- 17. GRANT ADMIN TO dev.sahwira@gmail.com
-- ============================================================

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'
FROM auth.users
WHERE email = 'dev.sahwira@gmail.com'
ON CONFLICT DO NOTHING;
