import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { FieldLabel } from "@/components/help-tip";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { ALL_CATEGORIES } from "@/lib/docusort/classify";
import { downloadText } from "@/lib/docusort/output";
import { listLocalLlmModels } from "@/lib/docusort/local-llm";
import { useDocuStore } from "@/lib/docusort/store";
import type { UiScale } from "@/lib/docusort/types";

export const Route = createFileRoute("/settings")({ component: SettingsPage });

function SettingsPage() {
  const settings = useDocuStore((s) => s.settings);
  const patch = useDocuStore((s) => s.patchSettings);
  const profiles = useDocuStore((s) => s.profiles);
  const applyProfile = useDocuStore((s) => s.applyProfile);
  const saveProfile = useDocuStore((s) => s.saveProfile);
  const deleteProfile = useDocuStore((s) => s.deleteProfile);
  const exportProfile = useDocuStore((s) => s.exportProfile);
  const importProfile = useDocuStore((s) => s.importProfile);
  const { theme, setTheme, scale, setScale } = useTheme();
  const [profileName, setProfileName] = useState("");
  const [category, setCategory] = useState("");
  const [checkingOllama, setCheckingOllama] = useState(false);
  const [ollamaStatus, setOllamaStatus] = useState("");
  const importRef = useRef<HTMLInputElement>(null);

  return (
    <AppShell title="Settings">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <p className="text-sm">
          <Link to="/" className="text-ink underline-offset-2 hover:underline">
            Home
          </Link>
        </p>
        <h1 className="mt-4 font-display text-4xl">Settings</h1>
        <p className="mt-2 text-muted">Advanced controls stay here so the main workflow stays simple.</p>

        <Section title="Appearance">
          <label className="flex flex-col gap-2 text-sm">
            Theme
            <select
              className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3"
              value={theme}
              onChange={(e) => {
                const t = e.target.value as typeof theme;
                setTheme(t);
                patch({ theme: t });
              }}
            >
              <option value="system">System default</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
          <label className="mt-4 flex flex-col gap-2 text-sm">
            Interface scale
            <select
              className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3"
              value={scale}
              onChange={(e) => {
                const s = e.target.value as UiScale;
                setScale(s);
                patch({ scale: s });
              }}
            >
              <option value="90">90%</option>
              <option value="100">100%</option>
              <option value="110">110%</option>
              <option value="125">125%</option>
            </select>
          </label>
        </Section>

        <Section title="Local LLM">
          <label className="flex items-center justify-between gap-3 text-sm">
            <span>
              <span className="block font-medium">Use Ollama for document analysis</span>
              <span className="mt-1 block text-muted">
                The model runs on this computer. If Ollama or the selected model is unavailable, DocuSort uses its
                built-in rule-based analyzer.
              </span>
            </span>
            <input
              type="checkbox"
              className="size-5 shrink-0 accent-fg"
              checked={settings.localLlmEnabled}
              onChange={(e) => patch({ localLlmEnabled: e.target.checked })}
            />
          </label>
          <label className="mt-4 flex flex-col gap-2 text-sm">
            Ollama model name
            <input
              className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3 font-mono"
              value={settings.localLlmModel}
              disabled={!settings.localLlmEnabled}
              onChange={(e) => patch({ localLlmModel: e.target.value })}
              placeholder="qwen2.5:3b"
            />
          </label>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              disabled={checkingOllama || !settings.localLlmEnabled || !settings.localLlmModel.trim()}
              onClick={async () => {
                setCheckingOllama(true);
                try {
                  const models = await listLocalLlmModels();
                  setOllamaStatus(
                    models.includes(settings.localLlmModel.trim())
                      ? `Connected; ${settings.localLlmModel.trim()} is installed.`
                      : `Connected, but ${settings.localLlmModel.trim()} is not installed. Run: ollama pull ${settings.localLlmModel.trim()}`,
                  );
                } catch (error) {
                  setOllamaStatus(error instanceof Error ? error.message : "Could not connect to Ollama.");
                } finally {
                  setCheckingOllama(false);
                }
              }}
            >
              {checkingOllama ? "Checking…" : "Check Ollama"}
            </Button>
            {ollamaStatus ? <p role="status" className="text-sm text-muted">{ollamaStatus}</p> : null}
          </div>
        </Section>

        <Section title="Profiles">
          <p className="mb-3 text-sm text-muted">Save an organization setup and reuse it. Profile → folder → review → process.</p>
          <ul className="grid gap-2">
            {profiles.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2">
                <span className="font-medium">{p.name}</span>
                <span className="flex flex-wrap gap-1">
                  <Button size="sm" variant="secondary" onClick={() => applyProfile(p.id)}>
                    Apply
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => downloadText(exportProfile(p.id), "DocuSort_Profile.json", "application/json")}
                  >
                    Export
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => deleteProfile(p.id)}>
                    Delete
                  </Button>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              className="h-11 flex-1 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm"
              placeholder="New profile name"
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
            />
            <Button
              variant="secondary"
              disabled={!profileName.trim()}
              onClick={() => {
                saveProfile(profileName.trim());
                setProfileName("");
              }}
            >
              Save current as profile
            </Button>
            <Button variant="ghost" onClick={() => importRef.current?.click()}>
              Import
            </Button>
            <input
              ref={importRef}
              type="file"
              accept="application/json"
              className="sr-only"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                importProfile(await file.text());
                e.target.value = "";
              }}
            />
          </div>
        </Section>

        <Section title="Categories">
          <p className="mb-3 text-sm text-muted">Built-in: {ALL_CATEGORIES.join(", ")}.</p>
          <div className="flex gap-2">
            <input
              className="h-11 flex-1 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm"
              placeholder="Custom category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <Button
              variant="secondary"
              disabled={!category.trim()}
              onClick={() => {
                patch({ customCategories: [...settings.customCategories, category.trim()] });
                setCategory("");
              }}
            >
              Add
            </Button>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {settings.customCategories.map((c) => (
              <li key={c} className="rounded-full border border-border px-3 py-1 text-xs">
                {c}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Advanced">
          <label className="flex items-center justify-between gap-3 text-sm">
            <span>
              <FieldLabel hint="Verbose diagnostics stay in the session. Never logs full document contents or unmasked PII.">
                Developer mode
              </FieldLabel>
            </span>
            <input type="checkbox" className="size-5 accent-fg" checked={settings.developerMode} onChange={(e) => patch({ developerMode: e.target.checked })} />
          </label>
          {settings.developerMode ? (
            <p className="mt-3 font-mono text-xs text-muted">
              Version 1.0.0 · engine local · hashing {settings.hashing ? "on" : "off"} · SortAI{" "}
              {settings.sortAiEnabled ? "on" : "off"}
            </p>
          ) : null}
        </Section>
      </div>
    </AppShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 border-t border-border pt-6">
      <h2 className="font-display text-2xl">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
