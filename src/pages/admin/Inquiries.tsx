import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Mail, Building2, Calendar, Trash2, CheckCircle2, Archive, Inbox } from "lucide-react";

import { AdminPageHeader, AdminLoading } from "@/components/admin/shared";
import { useToast } from "@/hooks/use-toast";

type Status = "new" | "contacted" | "archived";

const useInquiries = (status: Status | "all") =>
  useQuery({
    queryKey: ["inquiries", status],
    queryFn: async () => {
      const query = status !== "all" ? `?status=${status}` : "";
      const res = await fetch(`/api/admin/inquiries${query}`);
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
  });

const AdminInquiries = () => {
  const [filter, setFilter] = useState<Status | "all">("new");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { data, isLoading } = useInquiries(filter);
  const qc = useQueryClient();
  const { toast } = useToast();

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: Status }) => {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error(await res.text());
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["inquiries"] });
      qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
      toast({ title: "Updated" });
    },
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(await res.text());
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["inquiries"] });
      qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
      setSelectedId(null);
      toast({ title: "Deleted" });
    },
  });

  const selected = data?.find((d) => d.id === selectedId) ?? null;

  return (
    <>
      <AdminPageHeader title="Inquiries" description="Customer messages from the site." />

      <div className="flex gap-1 mb-4 border-b border-border">
        {(["new", "contacted", "archived", "all"] as const).map((s) => (
          <button
            key={s}
            onClick={() => {
              setFilter(s);
              setSelectedId(null);
            }}
            className={`px-3 py-2 text-xs font-mono uppercase tracking-wider border-b-2 transition-colors ${
              filter === s
                ? "border-foreground text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {isLoading ? (
        <AdminLoading />
      ) : (
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 space-y-2 max-h-[70vh] overflow-y-auto pr-2">
            {(data ?? []).length === 0 ? (
              <div className="rounded-md border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
                <Inbox className="h-6 w-6 mx-auto mb-3 opacity-50" />
                No inquiries here.
              </div>
            ) : (
              (data ?? []).map((i) => (
                <button
                  key={i.id}
                  onClick={() => setSelectedId(i.id)}
                  className={`w-full text-left rounded-sm border p-4 transition-colors ${
                    selectedId === i.id
                      ? "border-foreground bg-secondary/40"
                      : "border-border bg-card hover:bg-secondary/30"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium truncate flex-1">{i.name || i.email}</span>
                    {i.status === "new" && (
                      <span className="text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-accent text-accent-foreground">
                        New
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">{i.email}</div>
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{i.message}</p>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mt-2">
                    {new Date(i.created_at).toLocaleString()}
                  </div>
                </button>
              ))
            )}
          </div>

          <div className="lg:col-span-3">
            {selected ? (
              <div className="rounded-sm border border-border bg-card p-6 sticky top-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="font-display text-xl font-semibold tracking-tight">
                      {selected.name || "Unnamed"}
                    </div>
                    <a
                      href={`mailto:${selected.email}`}
                      className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 mt-1"
                    >
                      <Mail className="h-3.5 w-3.5" /> {selected.email}
                    </a>
                  </div>
                  <span
                    className={`text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded-sm ${
                      selected.status === "new"
                        ? "bg-accent text-accent-foreground"
                        : selected.status === "contacted"
                          ? "bg-secondary text-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {selected.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground mb-4 pb-4 border-b border-border">
                  {selected.company && (
                    <div className="flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5" /> {selected.company}
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(selected.created_at).toLocaleString()}
                  </div>
                  {selected.source && (
                    <div className="font-mono text-[10px] uppercase tracking-widest">
                      via {selected.source}
                    </div>
                  )}
                </div>

                <p className="text-sm leading-relaxed whitespace-pre-wrap mb-6">{selected.message}</p>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => updateStatus.mutate({ id: selected.id, status: "contacted" })}
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-sm bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:bg-foreground/90"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Mark contacted
                  </button>
                  <button
                    onClick={() => updateStatus.mutate({ id: selected.id, status: "archived" })}
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-sm border border-border text-xs font-mono uppercase tracking-wider hover:bg-secondary"
                  >
                    <Archive className="h-3.5 w-3.5" /> Archive
                  </button>
                  <button
                    onClick={() => {
                      if (confirm("Delete this inquiry permanently?")) remove.mutate(selected.id);
                    }}
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-sm border border-destructive/30 text-destructive text-xs font-mono uppercase tracking-wider hover:bg-destructive/10 ml-auto"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-md border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
                Select an inquiry to view details.
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default AdminInquiries;
