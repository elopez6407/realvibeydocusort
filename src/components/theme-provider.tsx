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

function readStored(): { theme: ThemeMode; scale: UiScale } {
  try {
    const raw = localStorage.getItem("docusort-appearance");
    if (!raw) return { theme: "system", scale: "100" };
    const parsed = JSON.parse(raw) as { theme?: ThemeMode; scale?: UiScale };
    return {
      theme: parsed.theme ?? "system",
      scale: parsed.scale ?? "100",
    };
  } catch {
    return { theme: "system", scale: "100" };
  }
}

function apply(theme: ThemeMode, scale: UiScale) {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = theme === "system" ? (prefersDark ? "dark" : "light") : theme;
  document.documentElement.classList.toggle("dark", resolved === "dark");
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
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setResolved(stored.theme === "system" ? (prefersDark ? "dark" : "light") : stored.theme);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      apply(theme, scale);
      const prefersDark = mq.matches;
      setResolved(theme === "system" ? (prefersDark ? "dark" : "light") : theme);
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
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        setResolved(t === "system" ? (prefersDark ? "dark" : "light") : t);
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
