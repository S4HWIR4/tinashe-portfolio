import { useQuery } from "@tanstack/react-query";
import { Shield, Loader2 } from "lucide-react";
import { AdminPageHeader, AdminLoading } from "@/components/admin/shared";
import { useAuth } from "@/hooks/auth-context";

type AdminRow = {
  id: string;
  user_id: string;
  role: string;
  created_at: number;
  email?: string | null;
  name?: string | null;
  image?: string | null;
};

const AdminTeam = () => {
  const { user: currentUser } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ["admins"],
    queryFn: async (): Promise<AdminRow[]> => {
      const res = await fetch("/api/admin/team");
      if (!res.ok) throw new Error("Failed to load admins");
      return res.json();
    },
  });

  return (
    <>
      <AdminPageHeader
        title="Admin Access"
        description="This admin panel is locked to a single approved Google account."
      />

      <div className="rounded-sm border border-border bg-card p-6 mb-6">
        <h2 className="font-display text-lg font-semibold tracking-tight mb-1">Approved admin account</h2>
        <p className="text-sm text-muted-foreground">
          Admin access is limited to a single Google account configured server-side.
          Additional admin accounts are disabled.
        </p>
      </div>

      {isLoading ? (
        <AdminLoading />
      ) : (
        <div className="rounded-sm border border-border bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30 text-left">
                <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Admin</th>
                <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Role</th>
                <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Since</th>
              </tr>
            </thead>
            <tbody>
              {(data ?? []).length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4" />
                      Waiting for the approved admin account to sign in.
                    </div>
                  </td>
                </tr>
              ) : (
                (data ?? []).map((row) => (
                  <tr key={row.id} className="border-b border-border last:border-b-0">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {row.image ? (
                          <img src={row.image} alt={row.name ?? row.email ?? "Admin"} className="h-8 w-8 rounded-full object-cover" />
                        ) : (
                          <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
                            <Shield className="h-3.5 w-3.5 text-accent" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium truncate">{row.name || row.email || row.user_id}</span>
                            {row.user_id === currentUser?.id && (
                              <span className="text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-secondary">
                                you
                              </span>
                            )}
                          </div>
                          <div className="font-mono text-[10px] text-muted-foreground truncate">
                            {row.email ?? row.user_id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{row.role}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {new Date(row.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default AdminTeam;
