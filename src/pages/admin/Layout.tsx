import { NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Inbox,
  BarChart3,
  Briefcase,
  Tag,
  Layers,
  Workflow,
  Quote,
  Building2,
  Users,
  Shield,
  Settings,
  LogOut,
  Loader2,
  ExternalLink,
  Sparkles,
  GraduationCap,
  Award,
  UserSquare2,
} from "lucide-react";
import { useAuth } from "@/hooks/auth-context";
import { LogoMark } from "@/components/site/LogoMark";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { cn } from "@/lib/utils";
import { useSEO } from "@/hooks/use-seo";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { divider: true, label: "Content" },
  { to: "/admin/projects", label: "Case Studies", icon: Briefcase },
  { to: "/admin/packages", label: "Packages", icon: Tag },
  { to: "/admin/services", label: "Services", icon: Layers },
  { to: "/admin/process", label: "Process", icon: Workflow },
  { to: "/admin/testimonials", label: "References", icon: Quote },
  { to: "/admin/brands", label: "Trusted Brands", icon: Building2 },
  { to: "/admin/team-members", label: "Team", icon: Users },
  { divider: true, label: "About me" },
  { to: "/admin/highlights", label: "Highlights", icon: Sparkles },
  { to: "/admin/skills", label: "Skills", icon: UserSquare2 },
  { to: "/admin/experiences", label: "Experience", icon: Briefcase },
  { to: "/admin/education", label: "Education", icon: GraduationCap },
  { to: "/admin/certifications", label: "Certifications", icon: Award },
  { divider: true, label: "Site" },
  { to: "/admin/settings", label: "Settings", icon: Settings },
  { to: "/admin/admins", label: "Admins", icon: Shield },
] as const;

const AdminLayout = () => {
  const { session, isAdmin, loading, signOut, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useSEO({
    title: "Admin | Tinashe Marufu",
    description: "Private admin area for Tinashe Marufu's portfolio.",
    path: location.pathname,
    canonical: `https://tinashe.co.zw${location.pathname}`,
    robots: "noindex, nofollow",
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }
  if (!session) return <Navigate to="/admin/login" replace />;
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="max-w-md text-center">
          <h1 className="font-display text-2xl font-semibold mb-2">Not an admin</h1>
          <p className="text-sm text-muted-foreground mb-6">
            Your account ({user?.email}) is not the approved admin Google account for this site.
          </p>
          <button
            onClick={async () => {
              await signOut();
              navigate("/admin/login");
            }}
            className="h-10 px-4 rounded-sm border border-border font-mono text-xs uppercase tracking-wider hover:bg-secondary"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar — sticky to viewport, nav scrolls independently */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-border bg-card sticky top-0 h-screen">
        <div className="p-5 border-b border-border">
          <NavLink to="/admin" className="flex items-center gap-2 group">
            <LogoMark variant="dark" />
            <div>
              <div className="font-display text-base font-semibold tracking-tight leading-tight">Tinashe Marufu</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Admin
              </div>
            </div>
          </NavLink>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {NAV.map((item, i) =>
            "divider" in item ? (
              <div
                key={`d-${i}`}
                className="px-3 pt-5 pb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70"
              >
                {item.label}
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={"end" in item ? item.end : false}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 h-9 rounded-sm text-sm font-medium transition-colors",
                    isActive
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )
                }
              >
                <item.icon className="h-4 w-4" strokeWidth={1.7} />
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="p-3 border-t border-border space-y-1">
          <div className="px-3 pb-1 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Theme
            </span>
            <ThemeToggle />
          </div>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-3 h-9 rounded-sm text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <ExternalLink className="h-4 w-4" /> View site
          </a>
          <button
            onClick={async () => {
              await signOut();
              navigate("/admin/login");
            }}
            className="w-full flex items-center gap-3 px-3 h-9 rounded-sm text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
          <div className="mx-3 mt-2 rounded-sm border border-border bg-background/70 p-3">
            <div className="flex items-center gap-3 min-w-0">
              {user?.image ? (
                <img src={user.image} alt={user.name ?? user.email ?? "Admin"} className="h-9 w-9 rounded-full object-cover" />
              ) : (
                <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center text-xs font-mono text-foreground">
                  {(user?.name ?? user?.email ?? "A").slice(0, 1).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <div className="font-medium text-sm truncate">{user?.name ?? "Signed in"}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Google admin
                </div>
              </div>
            </div>
            <div className="mt-2 truncate text-[10px] font-mono text-muted-foreground">
              {user?.email}
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center justify-between border-b border-border p-4 bg-card">
          <NavLink to="/admin" className="flex items-center gap-2 group">
            <LogoMark variant="dark" />
            <span className="font-display font-semibold">Admin</span>
          </NavLink>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={async () => {
                await signOut();
                navigate("/admin/login");
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border hover:bg-secondary"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
        {/* Mobile nav scroll */}
        <div className="md:hidden border-b border-border bg-card overflow-x-auto">
          <div className="flex gap-1 p-2 min-w-max">
            {NAV.filter((n) => !("divider" in n)).map((item) => (
              <NavLink
                key={(item as { to: string }).to}
                to={(item as { to: string }).to}
                end={"end" in item ? (item as { end: boolean }).end : false}
                className={({ isActive }) =>
                  cn(
                    "px-3 h-8 rounded-sm text-xs font-medium whitespace-nowrap inline-flex items-center",
                    isActive
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-secondary",
                  )
                }
              >
                {(item as { label: string }).label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="p-6 md:p-10 max-w-[1400px]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
