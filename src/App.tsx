import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import { ThemeProvider } from "@/hooks/use-theme";

// Eagerly load the main landing page — it's always the first thing users see
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";

// Chat launcher widget, not needed for first paint — keep it out of the main bundle
const FloatingWhatsApp = lazy(() =>
  import("react-floating-whatsapp").then((m) => ({ default: m.FloatingWhatsApp }))
);

// Lazy-load everything else so the main bundle stays lean
const Work = lazy(() => import("./pages/Work.tsx"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail.tsx"));
const AdminLogin = lazy(() => import("./pages/admin/Login.tsx"));
const AdminLayout = lazy(() => import("./pages/admin/Layout.tsx"));
const AdminDashboard = lazy(() => import("./pages/admin/Dashboard.tsx"));
const AdminInquiries = lazy(() => import("./pages/admin/Inquiries.tsx"));
const AdminAnalytics = lazy(() => import("./pages/admin/Analytics.tsx"));
const AdminProjects = lazy(() => import("./pages/admin/Projects.tsx"));
const AdminProjectEdit = lazy(() => import("./pages/admin/ProjectEdit.tsx"));
const AdminPackages = lazy(() => import("./pages/admin/Packages.tsx"));
const AdminServices = lazy(() => import("./pages/admin/Services.tsx"));
const AdminProcess = lazy(() => import("./pages/admin/Process.tsx"));
const AdminTestimonials = lazy(() => import("./pages/admin/Testimonials.tsx"));
const AdminBrands = lazy(() => import("./pages/admin/Brands.tsx"));
const AdminTeam = lazy(() => import("./pages/admin/Team.tsx"));
const AdminTeamMembers = lazy(() => import("./pages/admin/TeamMembers.tsx"));
const AdminSettings = lazy(() => import("./pages/admin/Settings.tsx"));
const AdminSkills = lazy(() => import("./pages/admin/Skills.tsx"));
const AdminExperiences = lazy(() => import("./pages/admin/Experiences.tsx"));
const AdminEducation = lazy(() => import("./pages/admin/Education.tsx"));
const AdminCertifications = lazy(() => import("./pages/admin/Certifications.tsx"));
const AdminHighlights = lazy(() => import("./pages/admin/Highlights.tsx"));

const WhatsAppWidget = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith("/admin")) return null;
  return (
    <Suspense fallback={null}>
      <FloatingWhatsApp
        phoneNumber="263776498283"
        accountName="Tinashe Marufu"
        statusMessage="Typically replies within 1 hour"
        chatMessage="Hi! 👋 Got a project in mind? I'd love to hear about it."
        placeholder="Type a message…"
        avatar="/tinashe-logo.png"
        messageDelay={1}
        allowClickAway
        allowEsc
      />
    </Suspense>
  );
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes — avoids redundant refetches on remount
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <WhatsAppWidget />
          <AuthProvider>
            <Suspense fallback={null}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/work" element={<Work />} />
                <Route path="/work/:slug" element={<ProjectDetail />} />

                {/* Admin */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="inquiries" element={<AdminInquiries />} />
                  <Route path="analytics" element={<AdminAnalytics />} />
                  <Route path="projects" element={<AdminProjects />} />
                  <Route path="projects/new" element={<AdminProjectEdit />} />
                  <Route path="projects/:id" element={<AdminProjectEdit />} />
                  <Route path="packages" element={<AdminPackages />} />
                  <Route path="services" element={<AdminServices />} />
                  <Route path="process" element={<AdminProcess />} />
                  <Route path="testimonials" element={<AdminTestimonials />} />
                  <Route path="brands" element={<AdminBrands />} />
                  <Route path="team-members" element={<AdminTeamMembers />} />
                  <Route path="skills" element={<AdminSkills />} />
                  <Route path="experiences" element={<AdminExperiences />} />
                  <Route path="education" element={<AdminEducation />} />
                  <Route path="certifications" element={<AdminCertifications />} />
                  <Route path="highlights" element={<AdminHighlights />} />
                  <Route path="admins" element={<AdminTeam />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
