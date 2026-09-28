import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { FieldLabel } from "@/components/help-tip";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { ALL_CATEGORIES } from "@/lib/docusort/classify";
import { downloadText } from "@/lib/docusort/output";
import { useDocuStore } from "@/lib/docusort/store";
import type { CpuMode, CustomRule, MemoryMode, UiScale } from "@/lib/docusort/types";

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
  const [rule, setRule] = useState<Partial<CustomRule>>({ name: "", category: "Finance", enabled: true });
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

        <Section title="Custom rules">
          <p className="mb-3 text-sm text-muted">Evaluated after scanning and classification. First match wins.</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <input className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm" placeholder="Rule name" value={rule.name ?? ""} onChange={(e) => setRule({ ...rule, name: e.target.value })} />
            <input className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm" placeholder='Filename contains, e.g. invoice' value={rule.filenameContains ?? ""} onChange={(e) => setRule({ ...rule, filenameContains: e.target.value })} />
            <input className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm" placeholder="Extension, e.g. xlsx" value={rule.extension ?? ""} onChange={(e) => setRule({ ...rule, extension: e.target.value })} />
            <input className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm" placeholder="Category path" value={rule.category ?? ""} onChange={(e) => setRule({ ...rule, category: e.target.value })} />
          </div>
          <Button
            className="mt-3"
            variant="secondary"
            disabled={!rule.name || !rule.category}
            onClick={() => {
              const next: CustomRule = {
                id: `r_${Date.now()}`,
                enabled: true,
                name: rule.name!,
                category: rule.category!,
                filenameContains: rule.filenameContains,
                extension: rule.extension,
              };
              patch({ customRules: [...settings.customRules, next] });
              setRule({ name: "", category: "Finance", enabled: true });
            }}
          >
            Add rule
          </Button>
          <ul className="mt-3 grid gap-2">
            {settings.customRules.map((r) => (
              <li key={r.id} className="flex items-center justify-between rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2 text-sm">
                <span>
                  {r.name} → {r.category}
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => patch({ customRules: settings.customRules.filter((x) => x.id !== r.id) })}
                >
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Resources">
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="text-sm">
              CPU
              <select className="mt-1 h-11 w-full rounded-[var(--radius-md)] border border-border bg-surface px-3" value={settings.cpu} onChange={(e) => patch({ cpu: e.target.value as CpuMode })}>
                <option value="low">Low</option>
                <option value="balanced">Balanced</option>
                <option value="maximum">Maximum</option>
              </select>
            </label>
            <label className="text-sm">
              Memory
              <select className="mt-1 h-11 w-full rounded-[var(--radius-md)] border border-border bg-surface px-3" value={settings.memory} onChange={(e) => patch({ memory: e.target.value as MemoryMode })}>
                <option value="conservative">Conservative</option>
                <option value="balanced">Balanced</option>
                <option value="maximum">Maximum</option>
              </select>
            </label>
            <label className="text-sm">
              Threads
              <input type="number" min={1} max={16} className="mt-1 h-11 w-full rounded-[var(--radius-md)] border border-border bg-surface px-3" value={settings.threads} onChange={(e) => patch({ threads: Number(e.target.value) })} />
            </label>
          </div>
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
