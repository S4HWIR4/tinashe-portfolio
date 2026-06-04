import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

export const ThemeToggle = ({ className }: { className?: string }) => {
  const { mode, resolved, setMode, canToggle } = useTheme();
  if (!canToggle) return null;

  const next = mode === "dark" ? "light" : mode === "light" ? "system" : "dark";
  const Icon = mode === "system" ? Monitor : resolved === "dark" ? Moon : Sun;
  const label =
    mode === "system" ? "System theme" : resolved === "dark" ? "Dark mode" : "Light mode";

  return (
    <button
      type="button"
      aria-label={`${label} — switch to ${next}`}
      title={`${label} — click to switch`}
      onClick={() => setMode(next)}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-background/60 text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground",
        className,
      )}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
};