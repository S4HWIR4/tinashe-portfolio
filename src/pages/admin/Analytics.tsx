import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AdminPageHeader, AdminLoading } from "@/components/admin/shared";
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, LineChart, Line } from "recharts";

const useAnalytics = () =>
  useQuery({
    queryKey: ["admin-analytics"],
    queryFn: async () => {
      const since = new Date(Date.now() - 30 * 86400000).toISOString();
      const { data: rows } = await supabase
        .from("site_visits")
        .select("path, referrer, created_at")
        .gte("created_at", since)
        .limit(10000);

      const visits = rows ?? [];

      // Daily series
      const daily: Record<string, number> = {};
      for (let i = 29; i >= 0; i--) {
        const d = new Date(Date.now() - i * 86400000);
        daily[d.toISOString().slice(0, 10)] = 0;
      }
      visits.forEach((r) => {
        const k = new Date(r.created_at).toISOString().slice(0, 10);
        if (k in daily) daily[k]++;
      });

      // Top paths
      const paths: Record<string, number> = {};
      visits.forEach((r) => {
        paths[r.path] = (paths[r.path] ?? 0) + 1;
      });
      const topPaths = Object.entries(paths)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([path, count]) => ({ path, count }));

      // Top referrers
      const refs: Record<string, number> = {};
      visits.forEach((r) => {
        if (!r.referrer) return;
        try {
          const host = new URL(r.referrer).hostname;
          refs[host] = (refs[host] ?? 0) + 1;
        } catch {
          // skip
        }
      });
      const topReferrers = Object.entries(refs)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([host, count]) => ({ host, count }));

      return {
        total: visits.length,
        series: Object.entries(daily).map(([date, visits]) => ({ date: date.slice(5), visits })),
        topPaths,
        topReferrers,
      };
    },
  });

const AdminAnalytics = () => {
  const { data, isLoading } = useAnalytics();
  if (isLoading || !data) return <AdminLoading />;

  return (
    <>
      <AdminPageHeader
        title="Analytics"
        description={`${data.total.toLocaleString()} visits in the last 30 days`}
      />

      <div className="rounded-sm border border-border bg-card p-6 mb-6">
        <h2 className="font-display text-lg font-semibold tracking-tight mb-4">Visits over time</h2>
        <div className="h-72">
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

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-sm border border-border bg-card p-6">
          <h2 className="font-display text-lg font-semibold tracking-tight mb-4">Top pages</h2>
          {data.topPaths.length === 0 ? (
            <p className="text-sm text-muted-foreground">No data yet.</p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.topPaths} layout="vertical" margin={{ top: 0, right: 10, bottom: 0, left: 80 }}>
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={10} />
                  <YAxis type="category" dataKey="path" stroke="hsl(var(--muted-foreground))" fontSize={10} width={120} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: 4,
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="count" fill="hsl(var(--foreground))" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-sm border border-border bg-card p-6">
          <h2 className="font-display text-lg font-semibold tracking-tight mb-4">Top referrers</h2>
          {data.topReferrers.length === 0 ? (
            <p className="text-sm text-muted-foreground">No referrer data yet.</p>
          ) : (
            <ul className="divide-y divide-border">
              {data.topReferrers.map((r) => (
                <li key={r.host} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="font-mono text-xs">{r.host}</span>
                  <span className="font-semibold">{r.count}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminAnalytics;
