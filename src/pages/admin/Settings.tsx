import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Save } from "lucide-react";

import { AdminPageHeader, AdminLoading } from "@/components/admin/shared";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { useToast } from "@/hooks/use-toast";

const SETTINGS = [
  {
    key: "hero",
    title: "Hero",
    description: "Top of homepage.",
    fields: [
      { name: "eyebrow", label: "Eyebrow" },
      { name: "greeting", label: "Greeting" },
      { name: "name_top", label: "Name (line 1)" },
      { name: "name_bottom", label: "Name (line 2)" },
      { name: "subtitle", label: "Subtitle", type: "textarea" },
      { name: "cta_primary", label: "Primary CTA label" },
      { name: "cta_secondary", label: "Secondary CTA label" },
      { name: "resume_url", label: "Resume URL", placeholder: "https://…" },
      { name: "portrait_url", label: "Portrait image", type: "image" as const, folder: "hero" },
      { name: "availability", label: "Availability badge" },
    ],
  },
  {
    key: "about",
    title: "About section",
    description: "Bio shown on the homepage About section.",
    fields: [
      { name: "eyebrow", label: "Eyebrow" },
      { name: "heading", label: "Heading", type: "textarea" },
      { name: "body", label: "Body", type: "textarea" },
      { name: "image_url", label: "About image", type: "image" as const, folder: "about" },
    ],
  },
  {
    key: "cta",
    title: "Contact CTA",
    description: "Bottom-of-page contact section.",
    fields: [
      { name: "eyebrow", label: "Eyebrow" },
      { name: "heading_top", label: "Heading line 1" },
      { name: "heading_bottom", label: "Heading line 2" },
      { name: "subtitle", label: "Subtitle", type: "textarea" },
    ],
  },
  {
    key: "contact",
    title: "Contact info",
    description: "Used in footer and CTA section.",
    fields: [
      { name: "email", label: "Primary email" },
      { name: "press_email", label: "Press email" },
      { name: "phone", label: "Phone" },
      { name: "location", label: "Location" },
      { name: "hours", label: "Working hours" },
    ],
  },
  {
    key: "social",
    title: "Social links",
    description: "Used in Hero, CTA and Footer.",
    fields: [
      { name: "github", label: "GitHub URL", placeholder: "https://github.com/…" },
      { name: "linkedin", label: "LinkedIn URL", placeholder: "https://linkedin.com/in/…" },
      { name: "old_portfolio", label: "Old portfolio URL (optional)", placeholder: "https://…" },
    ],
  },
  {
    key: "footer",
    title: "Footer",
    description: "Tagline, copyright and legal links.",
    fields: [
      { name: "tagline", label: "Tagline", type: "textarea" },
      { name: "copyright_name", label: "Copyright name" },
      { name: "privacy_url", label: "Privacy policy URL" },
      { name: "terms_url", label: "Terms URL" },
    ],
  },
  {
    key: "stats",
    title: "Stats strip",
    description: "Four-number band on the homepage. Provide a JSON array of { value, label }.",
    fields: [
      { name: "items", label: "Items (JSON)", type: "json", placeholder: '[{"value":"4+","label":"Years shipping"}]' },
    ],
  },
  {
    key: "ai_workflow",
    title: "AI Workflow section",
    description: "Headline copy, tool chips and numbered steps.",
    fields: [
      { name: "eyebrow", label: "Eyebrow" },
      { name: "heading_top", label: "Heading line 1" },
      { name: "heading_bottom", label: "Heading line 2" },
      { name: "subtitle", label: "Subtitle", type: "textarea" },
      { name: "tools", label: "Tool chips (JSON array of strings)", type: "json", placeholder: '["Cursor","Claude Sonnet"]' },
      { name: "steps", label: "Steps (JSON array of { k, title, body })", type: "json", placeholder: '[{"k":"01","title":"...","body":"..."}]' },
    ],
  },
  {
    key: "tech_stack",
    title: "Tech Stack groups",
    description: "Category cards on the Stack section. JSON array of { label, items: string[] }.",
    fields: [
      { name: "groups", label: "Groups (JSON)", type: "json", placeholder: '[{"label":"Frontend","items":["React","Next.js"]}]' },
    ],
  },
  {
    key: "seo",
    title: "SEO defaults",
    description: "Default metadata for the homepage.",
    fields: [
      { name: "title", label: "Title", placeholder: "<60 chars" },
      { name: "description", label: "Description", type: "textarea", placeholder: "<160 chars" },
    ],
  },
  {
    key: "theme",
    title: "Theme",
    description: "Default appearance and whether visitors can override it.",
    fields: [
      {
        name: "default_mode",
        label: "Default mode (dark | light | system)",
        placeholder: "dark",
      },
      {
        name: "allow_user_toggle",
        label: "Allow visitors to toggle? (true | false)",
        placeholder: "true",
      },
    ],
  },
] as const;

const SettingsCard = ({ config }: { config: (typeof SETTINGS)[number] }) => {
  const qc = useQueryClient();
  const { toast } = useToast();
  const [form, setForm] = useState<Record<string, unknown>>({});
  const [jsonErrors, setJsonErrors] = useState<Record<string, string>>({});

  const { data, isLoading } = useQuery({
    queryKey: ["site_settings", config.key],
    queryFn: async () => {
      const res = await fetch(`/api/admin/settings/${config.key}`);
      if (!res.ok) throw new Error(await res.text());
      const json = await res.json();
      return (json.value ?? {}) as Record<string, unknown>;
    },
  });

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  const save = useMutation({
    mutationFn: async () => {
      if (Object.values(jsonErrors).some(Boolean)) {
        throw new Error("Fix the JSON fields before saving.");
      }
      const res = await fetch(`/api/admin/settings/${config.key}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value: form }),
      });
      if (!res.ok) throw new Error(await res.text());
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["site_settings"] });
      toast({ title: `${config.title} saved` });
    },
    onError: (e: unknown) => {
      toast({
        title: "Could not save",
        description: e instanceof Error ? e.message : "Unknown error",
        variant: "destructive",
      });
    },
  });

  if (isLoading) return <AdminLoading />;

  return (
    <div className="rounded-sm border border-border bg-card p-6">
      <h2 className="font-display text-xl font-semibold tracking-tight">{config.title}</h2>
      <p className="text-sm text-muted-foreground mb-5">{config.description}</p>
      <div className="space-y-4">
        {config.fields.map((f) => (
          <div key={f.name}>
            <label className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5">
              {f.label}
            </label>
            {"type" in f && f.type === "image" ? (
              <ImageUpload
                value={(form[f.name] as string) ?? ""}
                onChange={(url) => setForm({ ...form, [f.name]: url })}
                folder={"folder" in f ? (f as { folder: string }).folder : "uploads"}
              />
            ) : "type" in f && f.type === "json" ? (
              <>
                <textarea
                  rows={6}
                  value={
                    typeof form[f.name] === "string"
                      ? (form[f.name] as string)
                      : form[f.name] != null
                        ? JSON.stringify(form[f.name], null, 2)
                        : ""
                  }
                  onChange={(e) => {
                    const raw = e.target.value;
                    setForm({ ...form, [f.name]: raw });
                    if (!raw.trim()) {
                      setJsonErrors({ ...jsonErrors, [f.name]: "" });
                      return;
                    }
                    try {
                      JSON.parse(raw);
                      setJsonErrors({ ...jsonErrors, [f.name]: "" });
                    } catch (err) {
                      setJsonErrors({
                        ...jsonErrors,
                        [f.name]: err instanceof Error ? err.message : "Invalid JSON",
                      });
                    }
                  }}
                  onBlur={(e) => {
                    const raw = e.target.value;
                    if (!raw.trim()) {
                      setForm({ ...form, [f.name]: null });
                      return;
                    }
                    try {
                      const parsed = JSON.parse(raw);
                      setForm({ ...form, [f.name]: parsed });
                    } catch {
                      /* keep raw string so user can fix */
                    }
                  }}
                  placeholder={"placeholder" in f ? f.placeholder : undefined}
                  className="w-full rounded-sm border border-border bg-background px-3 py-2 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-foreground/20"
                />
                {jsonErrors[f.name] && (
                  <p className="mt-1 text-[11px] text-destructive font-mono">{jsonErrors[f.name]}</p>
                )}
              </>
            ) : "type" in f && f.type === "textarea" ? (
              <textarea
                rows={3}
                value={(form[f.name] as string) ?? ""}
                onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                placeholder={"placeholder" in f ? f.placeholder : undefined}
                className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
              />
            ) : (
              <input
                type="text"
                value={(form[f.name] as string) ?? ""}
                onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                placeholder={"placeholder" in f ? f.placeholder : undefined}
                className="h-10 w-full rounded-sm border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
              />
            )}
          </div>
        ))}
      </div>
      <button
        onClick={() => save.mutate()}
        disabled={save.isPending}
        className="mt-5 inline-flex items-center gap-2 h-10 px-4 rounded-sm bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:bg-foreground/90 disabled:opacity-60"
      >
        {save.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
        Save
      </button>
    </div>
  );
};

const AdminSettings = () => (
  <>
    <AdminPageHeader title="Site Settings" description="Edit copy that appears across the site." />
    <div className="grid gap-6 lg:grid-cols-2">
      {SETTINGS.map((s) => (
        <SettingsCard key={s.key} config={s} />
      ))}
    </div>
  </>
);

export default AdminSettings;
