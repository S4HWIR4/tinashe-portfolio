import { useRef, useState } from "react";
import { ImageIcon, Loader2, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const BUCKET = "portfolio";

interface Props {
  value: string;
  onChange: (url: string) => void;
  folder?: string; // e.g. "projects", "avatars"
}

export const ImageUpload = ({ value, onChange, folder = "uploads" }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = async (file: File) => {
    setError(null);
    setUploading(true);

    const ext  = file.name.split(".").pop();
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: upErr } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { upsert: false, contentType: file.type });

    if (upErr) {
      const msg = upErr.message.toLowerCase().includes("bucket")
        ? `Storage bucket "${BUCKET}" not found. Go to Supabase → Storage → New bucket, name it "${BUCKET}", enable Public, and save.`
        : upErr.message;
      setError(msg);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    onChange(data.publicUrl);
    setUploading(false);
  };

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) upload(file);
    e.target.value = "";
  };

  const clear = () => onChange("");

  return (
    <div className="space-y-2">
      {value ? (
        <div className="relative w-full rounded-sm overflow-hidden border border-border bg-secondary/30 group">
          <img
            src={value}
            alt="Preview"
            className="w-full max-h-48 object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="h-8 px-3 rounded-sm bg-white text-black font-mono text-xs uppercase tracking-wider"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={clear}
              className="h-8 w-8 rounded-sm bg-white text-black flex items-center justify-center"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-full h-24 rounded-sm border-2 border-dashed border-border bg-background hover:bg-secondary/30 transition-colors flex flex-col items-center justify-center gap-2 text-muted-foreground disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <ImageIcon className="h-5 w-5" />
          )}
          <span className="font-mono text-[10px] uppercase tracking-widest">
            {uploading ? "Uploading…" : "Click to upload"}
          </span>
        </button>
      )}

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onPick}
      />

      {/* URL fallback */}
      <input
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Or paste an image URL…"
        className="h-9 w-full rounded-sm border border-border bg-background px-3 text-xs font-mono text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
      />

      {error && (
        <p className="text-xs text-destructive">{error}</p>
      )}
    </div>
  );
};
