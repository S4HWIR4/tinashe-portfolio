import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Loader2, Shield } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AdminPageHeader, AdminLoading } from "@/components/admin/shared";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

type AdminRow = { user_id: string; role: string; email: string | null; created_at: string };

const AdminTeam = () => {
  const qc = useQueryClient();
  const { toast } = useToast();
  const { user: currentUser } = useAuth();
  const [email, setEmail] = useState("");
  const [adding, setAdding] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admins"],
    queryFn: async () => {
      const { data: roles } = await supabase
        .from("user_roles")
        .select("user_id, role, created_at")
        .eq("role", "admin");

      if (!roles) return [];

      // Look up emails via profiles (we don't have direct access to auth.users)
      const ids = roles.map((r) => r.user_id);
      const { data: profiles } = await supabase
        .from("profiles")
        .select("id, full_name")
        .in("id", ids);
      const profileMap = new Map((profiles ?? []).map((p) => [p.id, p.full_name]));

      return roles.map((r) => ({
        user_id: r.user_id,
        role: r.role,
        email: profileMap.get(r.user_id) ?? r.user_id.slice(0, 8) + "…",
        created_at: r.created_at,
      })) as AdminRow[];
    },
  });

  const removeAdmin = useMutation({
    mutationFn: async (userId: string) => {
      const { error } = await supabase.from("user_roles").delete().eq("user_id", userId).eq("role", "admin");
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admins"] });
      toast({ title: "Admin removed" });
    },
  });

  // Note: granting admin requires looking up an existing user by email.
  // Supabase client cannot look up arbitrary users by email without service role.
  // So we instruct the new admin to sign up first, then we promote by user id.
  return (
    <>
      <AdminPageHeader
        title="Admin Access"
        description="Manage who has access to this admin panel."
      />

      <div className="rounded-sm border border-border bg-card p-6 mb-6">
        <h2 className="font-display text-lg font-semibold tracking-tight mb-1">Add an admin</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Ask the person to sign up at <code className="font-mono text-xs">/admin/login</code> first.
          Then paste their <strong>user ID</strong> below to grant them admin role.
        </p>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!email.trim()) return;
            setAdding(true);
            const { error } = await supabase.from("user_roles").insert({
              user_id: email.trim(),
              role: "admin",
            });
            setAdding(false);
            if (error) {
              toast({ title: "Could not add", description: error.message, variant: "destructive" });
              return;
            }
            setEmail("");
            qc.invalidateQueries({ queryKey: ["admins"] });
            toast({ title: "Admin added" });
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            placeholder="user UUID (from their profile after signup)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 h-10 rounded-sm border border-border bg-background px-3 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-foreground/20"
          />
          <button
            type="submit"
            disabled={adding}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-sm bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:bg-foreground/90 disabled:opacity-60"
          >
            {adding ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
            Grant admin
          </button>
        </form>
      </div>

      {isLoading ? (
        <AdminLoading />
      ) : (
        <div className="rounded-sm border border-border bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30 text-left">
                <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Name / ID</th>
                <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Role</th>
                <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Since</th>
                <th className="px-4 py-3 w-24 text-right" />
              </tr>
            </thead>
            <tbody>
              {(data ?? []).map((row) => (
                <tr key={row.user_id} className="border-b border-border last:border-b-0">
                  <td className="px-4 py-3 flex items-center gap-2">
                    <Shield className="h-3.5 w-3.5 text-accent" />
                    <span className="font-mono text-xs">{row.email}</span>
                    {row.user_id === currentUser?.id && (
                      <span className="text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-secondary">
                        you
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{row.role}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {new Date(row.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {row.user_id !== currentUser?.id && (
                      <button
                        onClick={() => {
                          if (confirm("Remove admin access for this user?")) removeAdmin.mutate(row.user_id);
                        }}
                        className="p-1.5 rounded hover:bg-destructive/10 text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-4 text-xs text-muted-foreground">
        Tip: your own user ID is <code className="font-mono">{currentUser?.id}</code>
      </p>
    </>
  );
};

export default AdminTeam;
