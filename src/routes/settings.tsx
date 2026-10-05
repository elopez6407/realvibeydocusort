import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { FieldLabel } from "@/components/help-tip";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { ALL_CATEGORIES } from "@/lib/docusort/classify";
import { getOllamaSetupChoice, installLocalOllama, listLocalLlmModels, pullLocalLlmModel } from "@/lib/docusort/local-llm";
import { downloadText } from "@/lib/docusort/output";
import { useDocuStore } from "@/lib/docusort/store";
import { APP_VERSION, type UiScale } from "@/lib/docusort/types";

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
  const importRef = useRef<HTMLInputElement>(null);
  const [ollamaWorking, setOllamaWorking] = useState(false);
  const [ollamaStatus, setOllamaStatus] = useState("");
  const [setupChoice, setSetupChoice] = useState<string | null>(null);

  useEffect(() => {
    void getOllamaSetupChoice().then(setSetupChoice).catch(() => setSetupChoice(null));
  }, []);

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
              <option value="high-contrast">High contrast</option>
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

        <Section title="Before you start">
          <div className="rounded-[var(--radius-md)] border border-border bg-surface p-4 text-sm text-muted">
            <p className="font-medium text-fg">What do I need?</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Windows 11 or a recent Linux desktop.</li>
              <li>A folder of documents to organize.</li>
              <li>Optional: Ollama installed for local AI-powered suggestions.</li>
              <li>Enough free disk space for model downloads if you use Ollama.</li>
            </ul>
          </div>
        </Section>

        <Section title="SortAI">
          <label className="flex items-center justify-between gap-3 text-sm">
            <span>
              <span className="block font-medium">Enable SortAI analysis</span>
              <span className="mt-1 block text-muted">
                Turn off to skip AI suggestions and use cautious local rules. DocuSort will not contact Ollama while disabled.
              </span>
            </span>
            <input
              type="checkbox"
              className="size-5 shrink-0 accent-fg"
              checked={settings.sortAiEnabled}
              onChange={(e) => patch({ sortAiEnabled: e.target.checked })}
            />
          </label>
        </Section>

        <Section title="Local LLM">
          <label className="flex items-center justify-between gap-3 text-sm">
            <span>
              <span className="block font-medium">Use Ollama as the local SortAI engine</span>
              <span className="mt-1 block text-muted">
                Ollama runs on this computer. If it is unavailable, DocuSort continues with conservative local rules.
              </span>
            </span>
            <input
              type="checkbox"
              className="size-5 shrink-0 accent-fg"
              checked={settings.localLlmEnabled && settings.sortAiEnabled}
              disabled={!settings.sortAiEnabled}
              onChange={(e) => patch({ localLlmEnabled: e.target.checked })}
            />
          </label>
          <label className="mt-4 flex flex-col gap-2 text-sm">
            Model name
            <input
              className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3 font-mono"
              value={settings.localLlmModel}
              disabled={!settings.localLlmEnabled || !settings.sortAiEnabled}
              onChange={(e) => patch({ localLlmModel: e.target.value })}
              placeholder="qwen2.5:3b"
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="secondary"
              disabled={ollamaWorking || !settings.sortAiEnabled}
              onClick={async () => {
                setOllamaWorking(true);
                try {
                  const message = await installLocalOllama();
                  setSetupChoice("install-requested");
                  setOllamaStatus(message);
                } catch (error) {
                  setOllamaStatus(error instanceof Error ? error.message : "Could not start the Ollama installer.");
                } finally {
                  setOllamaWorking(false);
                }
              }}
            >
              Install or reopen Ollama installer
            </Button>
            <Button
              variant="secondary"
              disabled={ollamaWorking || !settings.localLlmEnabled || !settings.sortAiEnabled}
              onClick={async () => {
                setOllamaWorking(true);
                try {
                  const models = await listLocalLlmModels();
                  setSetupChoice("available");
                  setOllamaStatus(
                    models.includes(settings.localLlmModel.trim())
                      ? `Connected; ${settings.localLlmModel.trim()} is installed.`
                      : `Connected, but ${settings.localLlmModel.trim()} is missing. Download it below.`,
                  );
                } catch (error) {
                  setOllamaStatus(error instanceof Error ? error.message : "Could not connect to Ollama.");
                } finally {
                  setOllamaWorking(false);
                }
              }}
            >
              Check Ollama
            </Button>
            <Button
              disabled={ollamaWorking || !settings.localLlmEnabled || !settings.sortAiEnabled || !settings.localLlmModel.trim()}
              onClick={async () => {
                setOllamaWorking(true);
                setOllamaStatus(`Downloading ${settings.localLlmModel.trim()}; this may take a while.`);
                try {
                  await pullLocalLlmModel(settings.localLlmModel.trim());
                  setSetupChoice("model-ready");
                  setOllamaStatus(`${settings.localLlmModel.trim()} is ready for local analysis.`);
                } catch (error) {
                  setOllamaStatus(error instanceof Error ? error.message : "Could not download the model.");
                } finally {
                  setOllamaWorking(false);
                }
              }}
            >
              Download selected model
            </Button>
          </div>
          {setupChoice === "skip" ? (
            <p className="mt-2 text-xs text-muted">Ollama was skipped during setup. You can start its installer here any time.</p>
          ) : null}
          {ollamaStatus ? <p role="status" className="mt-3 text-sm text-muted">{ollamaStatus}</p> : null}
        </Section>

        <Section title="AI Resource Management">
          <label className="flex items-center justify-between gap-3 text-sm">
            <span>
              <span className="block font-medium">Automatically close Ollama when DocuSort started it</span>
              <span className="mt-1 block text-muted">This frees resources after analysis when the app started Ollama itself.</span>
            </span>
            <input
              type="checkbox"
              className="size-5 shrink-0 accent-fg"
              checked={settings.autoCloseOllama}
              onChange={(e) => patch({ autoCloseOllama: e.target.checked })}
            />
          </label>
          <label className="mt-4 flex items-center justify-between gap-3 text-sm">
            <span>
              <span className="block font-medium">Leave Ollama running after analysis</span>
              <span className="mt-1 block text-muted">Useful when you want to reuse the local AI engine between sessions.</span>
            </span>
            <input
              type="checkbox"
              className="size-5 shrink-0 accent-fg"
              checked={settings.leaveOllamaRunning}
              onChange={(e) => patch({ leaveOllamaRunning: e.target.checked })}
            />
          </label>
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
              Version {APP_VERSION} · engine local · hashing {settings.hashing ? "on" : "off"} · SortAI{" "}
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
