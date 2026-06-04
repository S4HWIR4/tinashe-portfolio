
-- 1) site_settings: hide sensitive keys from public reads
DROP POLICY IF EXISTS "Public read settings" ON public.site_settings;

CREATE POLICY "Public read non-sensitive settings"
ON public.site_settings
FOR SELECT
USING (
  is_admin()
  OR key NOT IN ('contact', 'contact_info', 'contact_private', 'admin_email', 'admin_phone')
);

-- 2) site_visits: tighter insert validation to reduce spoof/garbage
DROP POLICY IF EXISTS "Public can log visits" ON public.site_visits;

CREATE POLICY "Public can log visits"
ON public.site_visits
FOR INSERT
WITH CHECK (
  path IS NOT NULL
  AND length(path) BETWEEN 1 AND 500
  AND (referrer IS NULL OR length(referrer) <= 500)
  AND (user_agent IS NULL OR length(user_agent) <= 500)
  AND (session_id IS NULL OR length(session_id) <= 100)
);

-- 3) Lock down trigger-only SECURITY DEFINER functions
REVOKE EXECUTE ON FUNCTION public.handle_new_user_profile() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user_role() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.touch_updated_at() FROM PUBLIC, anon, authenticated;

-- Keep has_role() / is_admin() executable — they are referenced by RLS policies and must be callable by the requesting role.
