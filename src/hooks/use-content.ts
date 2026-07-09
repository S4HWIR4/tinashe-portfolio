import { useQuery } from "@tanstack/react-query";

const api = {
  get: async <T>(path: string): Promise<T> => {
    const res = await fetch(`/api${path}`, { cache: "no-store" });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
};

export type ProjectMetric = { label: string; value: string };

export type Project = {
  id: string;
  slug: string;
  client: string;
  title: string;
  tagline?: string | null;
  summary?: string | null;
  challenge?: string | null;
  outcome?: string | null;
  approach: string[];
  services: string[];
  stack: string[];
  year?: string | null;
  duration?: string | null;
  team?: string | null;
  industry?: string | null;
  coverImage?: string | null;
  projectUrl?: string | null;
  metric?: string | null;
  metrics?: ProjectMetric[];
  quoteText?: string | null;
  quoteAuthor?: string | null;
  quoteRole?: string | null;
  nextSlug?: string | null;
  published?: boolean;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
};

export type Package = {
  id: string;
  slug: string;
  name: string;
  tagline?: string | null;
  price?: string | null;
  cadence?: string | null;
  duration?: string | null;
  bestFor?: string | null;
  features: string[];
  highlight?: boolean;
  sortOrder?: number;
  visible?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type ServiceArea = {
  id: string;
  name: string;
  description?: string | null;
  outcomes: string[];
  sortOrder?: number;
  visible?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type ProcessStep = {
  id: string;
  stepNumber: string;
  title: string;
  body?: string | null;
  week?: string | null;
  sortOrder?: number;
  visible?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type Testimonial = {
  id: string;
  author: string;
  role?: string | null;
  company?: string | null;
  quote: string;
  avatarUrl?: string | null;
  featured?: boolean;
  sortOrder?: number;
  visible?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type TrustedBrand = {
  id: string;
  name: string;
  logoUrl?: string | null;
  websiteUrl?: string | null;
  sortOrder?: number;
  visible?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type Skill = {
  id: string;
  name: string;
  percent: number;
  iconUrl?: string | null;
  sortOrder?: number;
  visible?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  period?: string | null;
  description?: string | null;
  sortOrder?: number;
  visible?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type Education = {
  id: string;
  qualification: string;
  institution: string;
  period?: string | null;
  description?: string | null;
  sortOrder?: number;
  visible?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  yearRange?: string | null;
  status?: string | null;
  sortOrder?: number;
  visible?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type AboutHighlight = {
  id: string;
  label: string;
  sortOrder?: number;
  visible?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  sortOrder?: number;
  visible?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export const useProjects = () =>
  useQuery({
    queryKey: ["projects"],
    queryFn: () => api.get<Project[]>("/projects"),
  });

export const useProject = (slug: string | undefined) =>
  useQuery({
    queryKey: ["project", slug],
    enabled: !!slug,
    queryFn: () => api.get<Project>(`/projects/${slug}`),
  });

export const usePackages = () =>
  useQuery({
    queryKey: ["packages"],
    queryFn: () => api.get<Package[]>("/packages"),
  });

export const useServiceAreas = () =>
  useQuery({
    queryKey: ["service_areas"],
    queryFn: () => api.get<ServiceArea[]>("/service-areas"),
  });

export const useProcessSteps = () =>
  useQuery({
    queryKey: ["process_steps"],
    queryFn: () => api.get<ProcessStep[]>("/process-steps"),
  });

export const useTestimonials = () =>
  useQuery({
    queryKey: ["testimonials"],
    queryFn: () => api.get<Testimonial[]>("/testimonials"),
  });

export const useTrustedBrands = () =>
  useQuery({
    queryKey: ["trusted_brands"],
    queryFn: () => api.get<TrustedBrand[]>("/trusted-brands"),
  });

export const useSiteSetting = <T = unknown>(key: string) =>
  useQuery({
    queryKey: ["site_settings", key],
    queryFn: () => api.get<T>(`/settings/${key}`),
  });

const visibleSorted = <T>(table: string) => async () => {
  const path = table.replace(/_/g, "-");
  return api.get<T[]>(`/${path}`);
};

export const useSkills = () =>
  useQuery({ queryKey: ["skills"], queryFn: visibleSorted<Skill>("skills") });
export const useExperiences = () =>
  useQuery({ queryKey: ["experiences"], queryFn: visibleSorted<Experience>("experiences") });
export const useEducation = () =>
  useQuery({ queryKey: ["education"], queryFn: visibleSorted<Education>("education") });
export const useCertifications = () =>
  useQuery({ queryKey: ["certifications"], queryFn: visibleSorted<Certification>("certifications") });
export const useAboutHighlights = () =>
  useQuery({ queryKey: ["about_highlights"], queryFn: visibleSorted<AboutHighlight>("about_highlights") });
export const useTeamMembers = () =>
  useQuery({ queryKey: ["team_members"], queryFn: visibleSorted<TeamMember>("team_members") });
