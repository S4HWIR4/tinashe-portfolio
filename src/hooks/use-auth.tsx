import { useEffect, useState, type ReactNode, useCallback } from "react";
import { authClient } from "@/lib/auth-client";
import { User, Session } from "better-auth";
import { AuthContext } from "@/hooks/auth-context";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const syncSession = useCallback(async (nextSession: Session | null, nextUser: User | null) => {
    setSession(nextSession);
    setUser(nextUser);

    if (!nextUser) {
      setIsAdmin(false);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/admin/me");
      const data = await res.json();
      setIsAdmin(Boolean(data?.admin));
    } catch {
      setIsAdmin(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      setLoading(true);
      const { data } = await authClient.getSession();
      if (!cancelled) {
        await syncSession(data?.session ?? null, data?.user ?? null);
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [syncSession]);

  const signOut = async () => {
    await authClient.signOut();
    setSession(null);
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{ session, user, isAdmin, loading, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
};


