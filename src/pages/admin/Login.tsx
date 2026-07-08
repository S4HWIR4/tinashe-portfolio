import { Navigate, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/hooks/auth-context";
import { useToast } from "@/hooks/use-toast";
import { LogoMark } from "@/components/site/LogoMark";
import { useMemo, useState } from "react";
import { useSEO } from "@/hooks/use-seo";

const AdminLogin = () => {
  const { session, user, isAdmin, loading } = useAuth();
  const location = useLocation();

  useSEO({
    title: "Admin Login | Tinashe Marufu",
    description: "Private admin login for Tinashe Marufu's portfolio.",
    path: "/admin/login",
    canonical: "https://tinashe.co.zw/admin/login",
    robots: "noindex, nofollow",
  });

  const { toast } = useToast();
  const [googleLoading, setGoogleLoading] = useState(false);
  const authError = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const error = params.get("error");
    const description = params.get("error_description");

    if (!error) return null;
    if (error === "ADMIN_SIGN_IN_NOT_ALLOWED") {
      return "This Google account is not allowed to access the admin.";
    }

    return description || "Google sign in failed.";
  }, [location.search]);

  const onGoogle = async () => {
    setGoogleLoading(true);
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: `${window.location.origin}/admin`,
      errorCallbackURL: `${window.location.origin}/admin/login`,
    });
    if (error) {
      setGoogleLoading(false);
      toast({
        title: "Google sign in failed",
        description: error.message,
        variant: "destructive",
      });
    }
    // on success Better Auth redirects the browser — no navigate() needed
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (session && isAdmin) return <Navigate to="/admin" replace />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6 surface-mesh">
      <div className="absolute inset-0 bg-grid bg-grid-fade pointer-events-none" />
      <div className="relative w-full max-w-sm">
        <div className="flex items-center gap-2 mb-10 group">
          <LogoMark variant="dark" />
          <span className="font-display text-lg font-semibold tracking-tight">Portfolio Admin</span>
        </div>

        <div className="rounded-sm border border-border bg-card p-8 shadow-[var(--shadow-elev)]">
          <h1 className="font-display text-2xl font-semibold tracking-tight">Sign in</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Sign in with your Google account to access the private admin area.
          </p>

          {authError && (
            <div className="mt-4 rounded-sm border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
              {authError}
            </div>
          )}

          <button
            type="button"
            onClick={onGoogle}
            disabled={googleLoading}
            className="mt-6 h-11 w-full rounded-sm border border-border bg-background text-foreground font-mono text-xs uppercase tracking-wider hover:bg-muted disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {googleLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5c-6.4 0-11.5-5.1-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.7 6.3 29.1 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.3-.3-3.5z"/>
                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16.1 19 13 24 13c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.7 6.8 29.1 5 24 5 16.3 5 9.7 9 6.3 14.7z"/>
                <path fill="#4CAF50" d="M24 43c5 0 9.6-1.9 13-5l-6-5.1c-1.9 1.3-4.3 2.1-7 2.1-5.3 0-9.8-3.4-11.4-8.1l-6.6 5.1C9.5 39 16.2 43 24 43z"/>
                <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.3 5.6l6 5.1c-.4.4 6.5-4.7 6.5-14.7 0-1.2-.1-2.3-.3-3.5z"/>
              </svg>
            )}
            Continue with Google
          </button>
        </div>

        {session && !isAdmin && (
          <div className="mt-4 rounded-sm border border-destructive/30 bg-destructive/5 p-4 text-sm">
            You're signed in as <strong>{user?.email}</strong>, but this account does not have admin access.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
