
-- Skills
CREATE TABLE public.skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  percent integer NOT NULL DEFAULT 80,
  icon_url text,
  visible boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read skills" ON public.skills FOR SELECT USING (visible = true OR is_admin());
CREATE POLICY "Admins manage skills" ON public.skills FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE TRIGGER skills_updated BEFORE UPDATE ON public.skills FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Experience
CREATE TABLE public.experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role text NOT NULL,
  company text NOT NULL,
  period text,
  description text,
  visible boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read experiences" ON public.experiences FOR SELECT USING (visible = true OR is_admin());
CREATE POLICY "Admins manage experiences" ON public.experiences FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE TRIGGER experiences_updated BEFORE UPDATE ON public.experiences FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Education
CREATE TABLE public.education (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  qualification text NOT NULL,
  institution text NOT NULL,
  period text,
  description text,
  visible boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read education" ON public.education FOR SELECT USING (visible = true OR is_admin());
CREATE POLICY "Admins manage education" ON public.education FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE TRIGGER education_updated BEFORE UPDATE ON public.education FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Certifications
CREATE TABLE public.certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  issuer text NOT NULL,
  year_range text,
  status text DEFAULT 'Completed',
  visible boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read certifications" ON public.certifications FOR SELECT USING (visible = true OR is_admin());
CREATE POLICY "Admins manage certifications" ON public.certifications FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE TRIGGER certifications_updated BEFORE UPDATE ON public.certifications FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- About highlights (the four-tag bullets like "UI/UX Design")
CREATE TABLE public.about_highlights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  visible boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.about_highlights ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read about_highlights" ON public.about_highlights FOR SELECT USING (visible = true OR is_admin());
CREATE POLICY "Admins manage about_highlights" ON public.about_highlights FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE TRIGGER about_highlights_updated BEFORE UPDATE ON public.about_highlights FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
