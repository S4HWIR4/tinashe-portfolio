import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const useProjects = () =>
  useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("published", true)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data;
    },
  });

export const useProject = (slug: string | undefined) =>
  useQuery({
    queryKey: ["project", slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", slug!)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const usePackages = () =>
  useQuery({
    queryKey: ["packages"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("packages")
        .select("*")
        .eq("visible", true)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

export const useServiceAreas = () =>
  useQuery({
    queryKey: ["service_areas"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("service_areas")
        .select("*")
        .eq("visible", true)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

export const useProcessSteps = () =>
  useQuery({
    queryKey: ["process_steps"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("process_steps")
        .select("*")
        .eq("visible", true)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

export const useTestimonials = () =>
  useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .eq("visible", true)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

export const useTrustedBrands = () =>
  useQuery({
    queryKey: ["trusted_brands"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("trusted_brands")
        .select("*")
        .eq("visible", true)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

export const useSiteSetting = <T = unknown>(key: string) =>
  useQuery({
    queryKey: ["site_settings", key],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", key)
        .maybeSingle();
      if (error) throw error;
      return (data?.value ?? null) as T | null;
    },
  });

const visibleSorted = (table: string) => async () => {
  const { data, error } = await supabase
    .from(table as never)
    .select("*")
    .eq("visible", true)
    .order("sort_order");
  if (error) throw error;
  return data as Record<string, unknown>[];
};

export const useSkills = () =>
  useQuery({ queryKey: ["skills"], queryFn: visibleSorted("skills") });
export const useExperiences = () =>
  useQuery({ queryKey: ["experiences"], queryFn: visibleSorted("experiences") });
export const useEducation = () =>
  useQuery({ queryKey: ["education"], queryFn: visibleSorted("education") });
export const useCertifications = () =>
  useQuery({ queryKey: ["certifications"], queryFn: visibleSorted("certifications") });
export const useAboutHighlights = () =>
  useQuery({ queryKey: ["about_highlights"], queryFn: visibleSorted("about_highlights") });
