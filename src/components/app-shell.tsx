import { Link } from "@tanstack/react-router";
import { Clock3, Info, Settings } from "lucide-react";
import { useEffect, useState } from "react";
import { DocuMark } from "./mark";
import { Button } from "./ui/button";
import { useTheme } from "./theme-provider";
import { getLocalLlmStatus, type OllamaStatus } from "@/lib/docusort/local-llm";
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
            <SortAiStatus />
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
              <option value="high-contrast">High contrast</option>
            </select>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
    </div>
  );
}

function SortAiStatus() {
  const sortAiEnabled = useDocuStore((s) => s.settings.sortAiEnabled);
  const localLlmEnabled = useDocuStore((s) => s.settings.localLlmEnabled);
  const model = useDocuStore((s) => s.settings.localLlmModel);
  const [status, setStatus] = useState<
    | { kind: "disabled" | "rules" | "connecting" | "error"; detail: string; info?: OllamaStatus }
    | { kind: "connected" | "model-missing" | "disconnected" | "not-installed"; detail: string; info?: OllamaStatus }
  >({ kind: "connecting", detail: "Checking SortAI availability." });

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      if (!sortAiEnabled) {
        setStatus({ kind: "disabled", detail: "SortAI is turned off. DocuSort will use conservative local classification." });
        return;
      }
      if (!localLlmEnabled) {
        setStatus({ kind: "rules", detail: "Ollama is disabled. SortAI will not connect; conservative local classification remains available." });
        return;
      }
      if (!window.docusortOllama) {
        setStatus({ kind: "disconnected", detail: "Ollama connection status is available inside the DocuSort desktop app." });
        return;
      }
      setStatus({ kind: "connecting", detail: "Checking Ollama installation, service, and selected model." });
      try {
        const info = await getLocalLlmStatus(model);
        if (!active) return;
        const detail = [
          `Ollama installed: ${info.installed ? "yes" : "no"}`,
          `Ollama running: ${info.running ? "yes" : "no"}`,
          `Configured model: ${model || "not set"}`,
          `Model available: ${info.modelAvailable ? "yes" : "no"}`,
          `AI-assisted analysis: ${info.modelAvailable ? "available" : "unavailable; conservative local classification will be used"}`,
          ...(info.error ? [info.error] : []),
        ].join(". ");
        if (!info.installed) setStatus({ kind: "not-installed", detail, info });
        else if (!info.running) setStatus({ kind: "disconnected", detail, info });
        else if (!info.modelAvailable) setStatus({ kind: "model-missing", detail, info });
        else setStatus({ kind: "connected", detail, info });
      } catch (error) {
        if (!active) return;
        setStatus({
          kind: "error",
          detail: error instanceof Error ? error.message : "Could not check SortAI availability.",
        });
      }
    };
    void refresh();
    const timer = window.setInterval(() => void refresh(), 15000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [sortAiEnabled, localLlmEnabled, model]);

  const connected = status.kind === "connected";
  const color =
    connected ? "bg-ok" :
      status.kind === "error" || status.kind === "not-installed" ? "bg-danger" :
        status.kind === "connecting" ? "bg-warn" : "bg-muted";
  const label =
    status.kind === "connected" ? "SortAI connected" :
      status.kind === "not-installed" ? "SortAI not installed" :
        status.kind === "disconnected" ? "SortAI disconnected" :
          status.kind === "model-missing" ? "SortAI model missing" :
            status.kind === "connecting" ? "SortAI connecting" :
              status.kind === "error" ? "SortAI error" :
                status.kind === "rules" ? "SortAI rules only" : "SortAI off";

  return (
    <Link
      to="/settings"
      title={`${status.detail} Click to open Settings.`}
      aria-label={`${label}. ${status.detail} Click to open Settings.`}
      className="inline-flex h-9 max-w-40 items-center gap-1.5 rounded-[var(--radius-sm)] border border-border bg-surface px-2 text-[10px] leading-tight text-muted sm:max-w-none sm:text-xs"
    >
      <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${color}`} />
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">AI</span>
    </Link>
  );
}
