import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Inbox, Eye, Briefcase, ArrowUpRight, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AdminPageHeader, AdminLoading } from "@/components/admin/shared";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const useDashboard = () =>
  useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: async () => {
      const since30 = new Date(Date.now() - 30 * 86400000).toISOString();
      const since7 = new Date(Date.now() - 7 * 86400000).toISOString();

      const [visits30, visits7, visitsAll, newInquiries, totalProjects, recent] = await Promise.all([
        supabase.from("site_visits").select("id", { count: "exact", head: true }).gte("created_at", since30),
        supabase.from("site_visits").select("id", { count: "exact", head: true }).gte("created_at", since7),
        supabase.from("site_visits").select("id", { count: "exact", head: true }),
        supabase.from("inquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
        supabase.from("projects").select("id", { count: "exact", head: true }),
        supabase
          .from("inquiries")
          .select("id, name, email, message, created_at, status")
          .order("created_at", { ascending: false })
          .limit(5),
      ]);

      // Build daily series for last 30 days
      const { data: visitRows } = await supabase
        .from("site_visits")
        .select("created_at")
        .gte("created_at", since30);

      const buckets: Record<string, number> = {};
      for (let i = 29; i >= 0; i--) {
        const d = new Date(Date.now() - i * 86400000);
        const key = d.toISOString().slice(0, 10);
        buckets[key] = 0;
      }
      (visitRows ?? []).forEach((r) => {
        const key = new Date(r.created_at).toISOString().slice(0, 10);
        if (key in buckets) buckets[key]++;
      });
      const series = Object.entries(buckets).map(([date, count]) => ({
        date: date.slice(5),
        visits: count,
      }));

      return {
        visits30: visits30.count ?? 0,
        visits7: visits7.count ?? 0,
        visitsAll: visitsAll.count ?? 0,
        newInquiries: newInquiries.count ?? 0,
        totalProjects: totalProjects.count ?? 0,
        recent: recent.data ?? [],
        series,
      };
    },
  });

const Stat = ({
  label,
  value,
  icon: Icon,
  to,
}: {
  label: string;
  value: number | string;
  icon: typeof Inbox;
  to?: string;
}) => {
  const inner = (
    <div className="rounded-sm border border-border bg-card p-6 transition-colors hover:bg-secondary/30 h-full">
      <div className="flex items-center justify-between mb-4">
        <Icon className="h-5 w-5 text-muted-foreground" strokeWidth={1.6} />
        {to && <ArrowUpRight className="h-4 w-4 text-muted-foreground" />}
      </div>
      <div className="font-display text-3xl font-semibold tracking-tight">{value}</div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
        {label}
      </div>
    </div>
  );
  return to ? <Link to={to}>{inner}</Link> : inner;
};

const AdminDashboard = () => {
  const { data, isLoading } = useDashboard();
  if (isLoading || !data) return <AdminLoading />;

  return (
    <>
      <AdminPageHeader title="Dashboard" description="Overview of activity across the site." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <Stat label="Visits · 7d" value={data.visits7} icon={Eye} to="/admin/analytics" />
        <Stat label="Visits · 30d" value={data.visits30} icon={Eye} to="/admin/analytics" />
        <Stat label="New inquiries" value={data.newInquiries} icon={Inbox} to="/admin/inquiries" />
        <Stat label="Case studies" value={data.totalProjects} icon={Briefcase} to="/admin/projects" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <div className="lg:col-span-2 rounded-sm border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold tracking-tight">Visits · last 30 days</h2>
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Total {data.visitsAll}
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.series} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={10} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={10} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 4,
                    fontSize: 12,
                  }}
                />
                <Line type="monotone" dataKey="visits" stroke="hsl(var(--foreground))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-sm border border-border bg-card p-6">
          <h2 className="font-display text-lg font-semibold tracking-tight mb-4">Recent inquiries</h2>
          {data.recent.length === 0 ? (
            <div className="text-sm text-muted-foreground py-8 text-center">No inquiries yet.</div>
          ) : (
            <ul className="space-y-3">
              {data.recent.map((i) => (
                <li key={i.id} className="text-sm border-b border-border pb-3 last:border-b-0 last:pb-0">
                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="font-medium truncate">{i.name || i.email}</span>
                    {i.status === "new" && (
                      <span className="ml-auto text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-accent text-accent-foreground">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-xs mt-1 line-clamp-2">{i.message}</p>
                </li>
              ))}
            </ul>
          )}
          <Link
            to="/admin/inquiries"
            className="mt-4 inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider hover:text-accent"
          >
            View all <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
