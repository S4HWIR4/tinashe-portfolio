import { createContext, useContext, useEffect, useState, ReactNode, useMemo } from "react";
import { useSiteSetting } from "@/hooks/use-content";

export type ThemeMode = "light" | "dark" | "system";
type Resolved = "light" | "dark";

type ThemeSettingsRaw = {
  default_mode?: string;
  allow_user_toggle?: boolean | string;
};

type Ctx = {
  mode: ThemeMode;
  resolved: Resolved;
  setMode: (m: ThemeMode) => void;
  canToggle: boolean;
};

const STORAGE_KEY = "tm_theme_pref";
const ThemeCtx = createContext<Ctx>({
  mode: "dark",
  resolved: "dark",
  setMode: () => {},
  canToggle: true,
});

const systemPrefers = (): Resolved =>
  typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";

const resolveMode = (m: ThemeMode): Resolved => (m === "system" ? systemPrefers() : m);

const applyClass = (r: Resolved) => {
  const html = document.documentElement;
  html.classList.toggle("dark", r === "dark");
  html.classList.toggle("light", r === "light");
  html.style.colorScheme = r;
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const { data: settings } = useSiteSetting<ThemeSettingsRaw>("theme");
  const allowToggle =
    typeof settings?.allow_user_toggle === "string"
      ? settings.allow_user_toggle.toLowerCase() !== "false"
      : (settings?.allow_user_toggle ?? true);
  const rawMode = (settings?.default_mode ?? "dark").toLowerCase();
  const defaultMode: ThemeMode =
    rawMode === "light" || rawMode === "system" ? (rawMode as ThemeMode) : "dark";

  const [mode, setModeState] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "dark";
    const stored = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    return stored ?? "dark";
  });

  // When settings load, if user has no stored override OR toggle is disabled, follow admin default
  useEffect(() => {
    if (!settings) return;
    const stored = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    if (!stored || !allowToggle) {
      setModeState(defaultMode);
    }
  }, [settings, defaultMode, allowToggle]);

  const resolved = useMemo(() => resolveMode(mode), [mode]);

  useEffect(() => {
    applyClass(resolved);
  }, [resolved]);

  // React to system changes when in 'system' mode
  useEffect(() => {
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const handler = () => applyClass(resolveMode("system"));
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [mode]);

  const setMode = (m: ThemeMode) => {
    if (!allowToggle) return;
    localStorage.setItem(STORAGE_KEY, m);
    setModeState(m);
  };

  return (
    <ThemeCtx.Provider value={{ mode, resolved, setMode, canToggle: allowToggle }}>
      {children}
    </ThemeCtx.Provider>
  );
};

export const useTheme = () => useContext(ThemeCtx);