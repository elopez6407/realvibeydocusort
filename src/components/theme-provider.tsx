import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { ThemeMode, UiScale } from "@/lib/docusort/types";

interface ThemeContextValue {
  theme: ThemeMode;
  resolved: "light" | "dark";
  scale: UiScale;
  setTheme: (t: ThemeMode) => void;
  setScale: (s: UiScale) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveTheme(theme: ThemeMode, prefersDark: boolean): "light" | "dark" {
  if (theme === "system") return prefersDark ? "dark" : "light";
  return theme === "dark" ? "dark" : "light";
}

function readStored(): { theme: ThemeMode; scale: UiScale } {
  try {
    const raw = localStorage.getItem("docusort-appearance");
    if (!raw) return { theme: "system", scale: "100" };
    const parsed = JSON.parse(raw) as { theme?: ThemeMode; scale?: UiScale; highContrast?: boolean };
    const theme = parsed.highContrast === true ? "high-contrast" : parsed.theme ?? "system";
    return {
      theme,
      scale: parsed.scale ?? "100",
    };
  } catch {
    return { theme: "system", scale: "100" };
  }
}

function apply(theme: ThemeMode, scale: UiScale) {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = resolveTheme(theme, prefersDark);
  document.documentElement.classList.toggle("dark", resolved === "dark");
  document.documentElement.classList.toggle("high-contrast", theme === "high-contrast");
  document.documentElement.dataset.scale = scale;
  document.documentElement.style.colorScheme = resolved;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("system");
  const [scale, setScaleState] = useState<UiScale>("100");
  const [resolved, setResolved] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = readStored();
    setThemeState(stored.theme);
    setScaleState(stored.scale);
    apply(stored.theme, stored.scale);
    setResolved(resolveTheme(stored.theme, window.matchMedia("(prefers-color-scheme: dark)").matches));
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      apply(theme, scale);
      setResolved(resolveTheme(theme, mq.matches));
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [theme, scale]);

  const api = useMemo<ThemeContextValue>(
    () => ({
      theme,
      resolved,
      scale,
      setTheme: (t) => {
        setThemeState(t);
        localStorage.setItem("docusort-appearance", JSON.stringify({ theme: t, scale }));
        apply(t, scale);
        setResolved(resolveTheme(t, window.matchMedia("(prefers-color-scheme: dark)").matches));
      },
      setScale: (s) => {
        setScaleState(s);
        localStorage.setItem("docusort-appearance", JSON.stringify({ theme, scale: s }));
        apply(theme, s);
      },
    }),
    [theme, resolved, scale],
  );

  return <ThemeContext.Provider value={api}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
