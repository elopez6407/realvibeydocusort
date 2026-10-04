import { Link } from "@tanstack/react-router";
import { Clock3, Info, Settings } from "lucide-react";
import { DocuMark } from "./mark";
import { Button } from "./ui/button";
import { useTheme } from "./theme-provider";
import { useDocuStore } from "@/lib/docusort/store";

export function AppShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: string;
}) {
  const { theme, setTheme } = useTheme();
  const step = useDocuStore((s) => s.step);

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => {
            if (step === "complete" || step === "error") useDocuStore.getState().resetSession();
          }}>
            <DocuMark className="size-7" />
            <span className="font-display text-lg tracking-tight">DocuSort</span>
          </Link>
          {title ? <p className="hidden text-sm text-muted sm:block">{title}</p> : null}
          <nav className="flex items-center gap-1">
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link to="/history">
                <Clock3 /> History
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon" className="sm:hidden" aria-label="History">
              <Link to="/history">
                <Clock3 />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link to="/about">
                <Info /> About
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link to="/settings">
                <Settings /> Settings
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon" className="sm:hidden" aria-label="Settings">
              <Link to="/settings">
                <Settings />
              </Link>
            </Button>
            <label className="sr-only" htmlFor="theme-select">
              Appearance
            </label>
            <select
              id="theme-select"
              value={theme}
              onChange={(e) => setTheme(e.target.value as typeof theme)}
              className="h-11 rounded-[var(--radius-sm)] border border-border bg-surface px-2 text-xs text-fg"
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
    </div>
  );
}
