import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Edit3, Eye, EyeOff, Loader2 } from "lucide-react";

import { useToast } from "@/hooks/use-toast";
import { ImageUpload } from "@/components/admin/ImageUpload";

type Field = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "boolean" | "array" | "url" | "image";
  placeholder?: string;
  folder?: string; // storage folder for image type
};

export type CrudConfig = {
  table: string;
  title: string;
  description?: string;
  fields: Field[];
  listColumns: { name: string; label: string }[];
  hasVisible?: boolean;
  hasFeatured?: boolean;
  hasSortOrder?: boolean;
  defaultValues?: Record<string, unknown>;
};

const emptyValue = (f: Field) => {
  if (f.type === "boolean") return false;
  if (f.type === "number") return 0;
  if (f.type === "array") return [];
  return "";
};

export const CrudPage = ({ config }: { config: CrudConfig }) => {
  const qc = useQueryClient();
  const { toast } = useToast();
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);

  const list = useQuery({
    queryKey: [config.table],
    queryFn: async () => {
      const res = await fetch(`/api/admin/${config.table}`, { cache: "no-store" });
      if (!res.ok) throw new Error(await res.text());
      return res.json() as Promise<Record<string, unknown>[]>;
    },
  });

  const save = useMutation({
    mutationFn: async (record: Record<string, unknown>) => {
      const id = record.id;
      const payload = { ...record };
      delete payload.id;
      delete payload.created_at;
      delete payload.createdAt;
      delete payload.updated_at;
      delete payload.updatedAt;
      if (id) {
        const res = await fetch(`/api/admin/${config.table}/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(await res.text());
      } else {
        const res = await fetch(`/api/admin/${config.table}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(await res.text());
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [config.table] });
      qc.invalidateQueries(); // refresh public site queries too
      setEditing(null);
      toast({ title: "Saved" });
    },
    onError: (e: Error) => toast({ title: "Save failed", description: e.message, variant: "destructive" }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/${config.table}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(await res.text());
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [config.table] });
      qc.invalidateQueries();
      toast({ title: "Deleted" });
    },
  });

  const toggleVisible = useMutation({
    mutationFn: async ({ id }: { id: string; visible: boolean }) => {
      const res = await fetch(`/api/admin/${config.table}/${id}/visible`, { method: "PATCH" });
      if (!res.ok) throw new Error(await res.text());
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [config.table] });
      qc.invalidateQueries();
    },
  });

  const startNew = () => {
    const blank: Record<string, unknown> = { ...(config.defaultValues ?? {}) };
    config.fields.forEach((f) => {
      if (!(f.name in blank)) blank[f.name] = emptyValue(f);
    });
    if (config.hasVisible) blank.visible = true;
    if (config.hasFeatured) blank.featured = false;
    if (config.hasSortOrder) blank.sort_order = (list.data?.length ?? 0) + 1;
    setEditing(blank);
  };

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">{config.title}</h1>
          {config.description && <p className="text-sm text-muted-foreground mt-1">{config.description}</p>}
        </div>
        <button
          onClick={startNew}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-sm bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:bg-foreground/90"
        >
          <Plus className="h-4 w-4" /> New
        </button>
      </div>

      {list.isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="rounded-sm border border-border bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30 text-left">
                {config.listColumns.map((c) => (
                  <th key={c.name} className="px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {c.label}
                  </th>
                ))}
                {config.hasVisible && <th className="px-4 py-3 w-12" />}
                <th className="px-4 py-3 w-24 text-right font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {(list.data ?? []).map((row) => (
                <tr key={row.id as string} className="border-b border-border last:border-b-0 hover:bg-secondary/20">
                  {config.listColumns.map((c) => {
                    const val = row[c.name];
                    return (
                      <td key={c.name} className="px-4 py-3 max-w-xs truncate">
                        {Array.isArray(val) ? val.join(", ") : typeof val === "boolean" ? (val ? "Yes" : "No") : (val as string)}
                      </td>
                    );
                  })}
                  {config.hasVisible && (
                    <td className="px-4 py-3">
                      <button
                        onClick={() =>
                          toggleVisible.mutate({ id: row.id as string, visible: !(row.visible as boolean) })
                        }
                        title={row.visible ? "Hide" : "Show"}
                      >
                        {row.visible ? (
                          <Eye className="h-4 w-4" />
                        ) : (
                          <EyeOff className="h-4 w-4 text-muted-foreground" />
                        )}
                      </button>
                    </td>
                  )}
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <button onClick={() => setEditing(row)} className="p-1.5 rounded hover:bg-secondary" title="Edit">
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm("Delete this item?")) remove.mutate(row.id as string);
                        }}
                        className="p-1.5 rounded hover:bg-destructive/10 text-destructive"
                        title="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {(list.data ?? []).length === 0 && (
                <tr>
                  <td colSpan={99} className="px-4 py-12 text-center text-sm text-muted-foreground">
                    Nothing here yet. Click "New" to add your first.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <EditDrawer
          record={editing}
          fields={config.fields}
          hasVisible={config.hasVisible}
          hasFeatured={config.hasFeatured}
          hasSortOrder={config.hasSortOrder}
          onClose={() => setEditing(null)}
          onSave={(r) => save.mutate(r)}
          saving={save.isPending}
        />
      )}
    </>
  );
};

const EditDrawer = ({
  record,
  fields,
  hasVisible,
  hasFeatured,
  hasSortOrder,
  onClose,
  onSave,
  saving,
}: {
  record: Record<string, unknown>;
  fields: Field[];
  hasVisible?: boolean;
  hasFeatured?: boolean;
  hasSortOrder?: boolean;
  onClose: () => void;
  onSave: (r: Record<string, unknown>) => void;
  saving: boolean;
}) => {
  const [form, setForm] = useState<Record<string, unknown>>(record);

  const update = (k: string, v: unknown) => setForm({ ...form, [k]: v });

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-foreground/40 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-xl h-full bg-card border-l border-border overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-5 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">{record.id ? "Edit" : "Create"}</h2>
          <button onClick={onClose} className="text-sm text-muted-foreground hover:text-foreground">
            Close
          </button>
        </div>
        <form
          noValidate
          className="p-5 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            onSave(form);
          }}
        >
          {fields.map((f) => (
            <div key={f.name}>
              <label className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5">
                {f.label}
              </label>
              {f.type === "textarea" ? (
                <textarea
                  rows={4}
                  value={(form[f.name] as string) ?? ""}
                  onChange={(e) => update(f.name, e.target.value)}
                  placeholder={f.placeholder}
                  className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
                />
              ) : f.type === "boolean" ? (
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={!!form[f.name]}
                    onChange={(e) => update(f.name, e.target.checked)}
                  />
                  <span className="text-sm">Enabled</span>
                </label>
              ) : f.type === "number" ? (
                <input
                  type="number"
                  value={(form[f.name] as number) ?? 0}
                  onChange={(e) => update(f.name, Number(e.target.value))}
                  className="h-10 w-full rounded-sm border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
                />
              ) : f.type === "array" ? (
                <textarea
                  rows={3}
                  value={((form[f.name] as string[]) ?? []).join("\n")}
                  onChange={(e) => update(f.name, e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))}
                  placeholder="One per line"
                  className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-foreground/20"
                />
              ) : f.type === "image" ? (
                <ImageUpload
                  value={(form[f.name] as string) ?? ""}
                  onChange={(url) => update(f.name, url)}
                  folder={f.folder ?? "uploads"}
                />
              ) : (
                <input
                  type="text"
                  inputMode={f.type === "url" ? "url" : undefined}
                  autoComplete={f.type === "url" ? "url" : undefined}
                  value={(form[f.name] as string) ?? ""}
                  onChange={(e) => update(f.name, e.target.value)}
                  placeholder={f.placeholder}
                  className="h-10 w-full rounded-sm border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
                />
              )}
            </div>
          ))}

          <div className="flex gap-4 pt-2 border-t border-border">
            {hasVisible && (
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={!!form.visible}
                  onChange={(e) => update("visible", e.target.checked)}
                />
                <span className="text-sm">Visible on site</span>
              </label>
            )}
            {hasFeatured && (
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={!!form.featured}
                  onChange={(e) => update("featured", e.target.checked)}
                />
                <span className="text-sm">Featured</span>
              </label>
            )}
            {hasSortOrder && (
              <label className="inline-flex items-center gap-2">
                <span className="text-sm">Order</span>
                <input
                  type="number"
                  value={(form.sort_order as number) ?? 0}
                  onChange={(e) => update("sort_order", Number(e.target.value))}
                  className="h-8 w-16 rounded-sm border border-border bg-background px-2 text-sm"
                />
              </label>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-4 rounded-sm border border-border text-xs font-mono uppercase tracking-wider hover:bg-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="h-10 px-4 rounded-sm bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:bg-foreground/90 disabled:opacity-60 inline-flex items-center gap-2"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
