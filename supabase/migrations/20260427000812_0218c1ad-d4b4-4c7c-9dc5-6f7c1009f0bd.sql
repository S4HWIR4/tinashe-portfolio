
-- ============= ROLES =============
CREATE TYPE public.app_role AS ENUM ('admin', 'editor');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.has_role(auth.uid(), 'admin')
$$;

-- First user becomes admin automatically
CREATE OR REPLACE FUNCTION public.handle_new_user_role()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin') THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin');
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created_role
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_role();

-- user_roles policies
CREATE POLICY "Admins manage roles" ON public.user_roles FOR ALL
  USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Users see own roles" ON public.user_roles FOR SELECT
  USING (user_id = auth.uid());

-- ============= PROFILES =============
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name) VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created_profile
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_profile();

CREATE POLICY "Profiles readable by admins" ON public.profiles FOR SELECT USING (public.is_admin() OR id = auth.uid());
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (id = auth.uid());

-- ============= updated_at trigger =============
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;

-- ============= PROJECTS =============
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  client TEXT NOT NULL,
  industry TEXT,
  title TEXT NOT NULL,
  tagline TEXT,
  metric TEXT,
  metrics JSONB DEFAULT '[]'::jsonb,
  year TEXT,
  duration TEXT,
  team TEXT,
  services TEXT[] DEFAULT '{}',
  stack TEXT[] DEFAULT '{}',
  summary TEXT,
  challenge TEXT,
  approach TEXT[] DEFAULT '{}',
  outcome TEXT,
  quote_text TEXT,
  quote_author TEXT,
  quote_role TEXT,
  next_slug TEXT,
  cover_image TEXT,
  published BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER projects_touch BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE POLICY "Public read published projects" ON public.projects FOR SELECT USING (published = true OR public.is_admin());
CREATE POLICY "Admins manage projects" ON public.projects FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============= PACKAGES =============
CREATE TABLE public.packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT,
  price TEXT,
  cadence TEXT,
  duration TEXT,
  best_for TEXT,
  features TEXT[] DEFAULT '{}',
  highlight BOOLEAN NOT NULL DEFAULT false,
  visible BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER packages_touch BEFORE UPDATE ON public.packages FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE POLICY "Public read packages" ON public.packages FOR SELECT USING (visible = true OR public.is_admin());
CREATE POLICY "Admins manage packages" ON public.packages FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============= SERVICE AREAS =============
CREATE TABLE public.service_areas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  outcomes TEXT[] DEFAULT '{}',
  visible BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.service_areas ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER service_areas_touch BEFORE UPDATE ON public.service_areas FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE POLICY "Public read service_areas" ON public.service_areas FOR SELECT USING (visible = true OR public.is_admin());
CREATE POLICY "Admins manage service_areas" ON public.service_areas FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============= PROCESS STEPS =============
CREATE TABLE public.process_steps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  step_number TEXT NOT NULL,
  title TEXT NOT NULL,
  week TEXT,
  body TEXT,
  visible BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.process_steps ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER process_steps_touch BEFORE UPDATE ON public.process_steps FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE POLICY "Public read process_steps" ON public.process_steps FOR SELECT USING (visible = true OR public.is_admin());
CREATE POLICY "Admins manage process_steps" ON public.process_steps FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============= TESTIMONIALS =============
CREATE TABLE public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote TEXT NOT NULL,
  author TEXT NOT NULL,
  role TEXT,
  company TEXT,
  avatar_url TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  visible BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER testimonials_touch BEFORE UPDATE ON public.testimonials FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE POLICY "Public read testimonials" ON public.testimonials FOR SELECT USING (visible = true OR public.is_admin());
CREATE POLICY "Admins manage testimonials" ON public.testimonials FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============= TRUSTED BRANDS =============
CREATE TABLE public.trusted_brands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  logo_url TEXT,
  website_url TEXT,
  visible BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.trusted_brands ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER trusted_brands_touch BEFORE UPDATE ON public.trusted_brands FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE POLICY "Public read trusted_brands" ON public.trusted_brands FOR SELECT USING (visible = true OR public.is_admin());
CREATE POLICY "Admins manage trusted_brands" ON public.trusted_brands FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============= INQUIRIES =============
CREATE TYPE public.inquiry_status AS ENUM ('new', 'contacted', 'archived');

CREATE TABLE public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  email TEXT NOT NULL,
  company TEXT,
  message TEXT NOT NULL,
  source TEXT,
  status inquiry_status NOT NULL DEFAULT 'new',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER inquiries_touch BEFORE UPDATE ON public.inquiries FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE POLICY "Public can submit inquiries" ON public.inquiries FOR INSERT WITH CHECK (
  email IS NOT NULL AND length(email) <= 255 AND length(message) <= 5000
);
CREATE POLICY "Admins read inquiries" ON public.inquiries FOR SELECT USING (public.is_admin());
CREATE POLICY "Admins update inquiries" ON public.inquiries FOR UPDATE USING (public.is_admin());
CREATE POLICY "Admins delete inquiries" ON public.inquiries FOR DELETE USING (public.is_admin());

-- ============= SITE VISITS =============
CREATE TABLE public.site_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  path TEXT NOT NULL,
  referrer TEXT,
  user_agent TEXT,
  session_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.site_visits ENABLE ROW LEVEL SECURITY;
CREATE INDEX site_visits_created_at_idx ON public.site_visits(created_at DESC);
CREATE INDEX site_visits_path_idx ON public.site_visits(path);
CREATE POLICY "Public can log visits" ON public.site_visits FOR INSERT WITH CHECK (length(path) <= 500);
CREATE POLICY "Admins read visits" ON public.site_visits FOR SELECT USING (public.is_admin());

-- ============= SITE SETTINGS =============
CREATE TABLE public.site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER site_settings_touch BEFORE UPDATE ON public.site_settings FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE POLICY "Public read settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Admins manage settings" ON public.site_settings FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============= TEAM MEMBERS =============
CREATE TABLE public.team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT,
  bio TEXT,
  avatar_url TEXT,
  linkedin_url TEXT,
  github_url TEXT,
  visible BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER team_members_touch BEFORE UPDATE ON public.team_members FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE POLICY "Public read team_members" ON public.team_members FOR SELECT USING (visible = true OR public.is_admin());
CREATE POLICY "Admins manage team_members" ON public.team_members FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============= STORAGE =============
INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true)
  ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read media" ON storage.objects FOR SELECT USING (bucket_id = 'media');
CREATE POLICY "Admins upload media" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'media' AND public.is_admin());
CREATE POLICY "Admins update media" ON storage.objects FOR UPDATE USING (bucket_id = 'media' AND public.is_admin());
CREATE POLICY "Admins delete media" ON storage.objects FOR DELETE USING (bucket_id = 'media' AND public.is_admin());
