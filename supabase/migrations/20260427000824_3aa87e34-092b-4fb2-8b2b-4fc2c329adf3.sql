
-- Fix function search path
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;

-- Tighten media bucket: drop broad SELECT, replace with admin-only listing.
-- Public URLs (generated via getPublicUrl) still work because they bypass RLS.
DROP POLICY IF EXISTS "Public read media" ON storage.objects;
CREATE POLICY "Admins list media" ON storage.objects FOR SELECT USING (bucket_id = 'media' AND public.is_admin());
