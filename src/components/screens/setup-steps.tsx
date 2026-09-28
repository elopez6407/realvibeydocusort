import { FieldLabel } from "../help-tip";
import { OptionCard } from "../option-card";
import { WizardChrome } from "../wizard-chrome";
import { useDocuStore } from "@/lib/docusort/store";
import type { DatePlacement, NamingStyle, OrganizationStrategy, PerformanceMode } from "@/lib/docusort/types";

export function OrganizationStep() {
  const settings = useDocuStore((s) => s.settings);
  const patch = useDocuStore((s) => s.patchSettings);
  const next = useDocuStore((s) => s.next);
  const back = useDocuStore((s) => s.back);
  const folderName = useDocuStore((s) => s.folderName);
  const count = useDocuStore((s) => s.incoming.length);

  return (
    <WizardChrome
      current="organization"
      title="How should this folder be organized?"
      subtitle={`${count} files from “${folderName}”. Only one primary strategy is used per session. Originals stay untouched.`}
      onBack={back}
      onContinue={next}
    >
      <div className="grid gap-3">
        {(
          [
            {
              value: "streamlined",
              title: "Streamlined",
              description: "Fewer folders, broad categories, faster to browse.",
              example: "Work/\nFinance/\nProjects/\nPersonal/",
            },
            {
              value: "detailed",
              title: "Detailed",
              description: "More subfolders for invoices, reports, contracts, and projects.",
              example: "Finance/Invoices/\nProjects/Active/\nLegal/Contracts/",
            },
            {
              value: "fileType",
              title: "File type",
              description: "Group by Word, Excel, PowerPoint, images, and PDF.",
              example: "Word/\nExcel/\nImages/",
            },
            {
              value: "date",
              title: "Date",
              description: "Group by year, then month or quarter.",
              example: "2026/August/\nor 2026/Q3/",
            },
            {
              value: "aiRecommended",
              title: "SortAI recommended",
              description: "Let on-device analysis propose a structure from document content.",
              example: "Projects/Project_Alpha/\nFinance/Invoices/",
            },
          ] as const
        ).map((opt) => (
          <OptionCard
            key={opt.value}
            name="org"
            value={opt.value}
            selected={settings.organization === opt.value}
            title={opt.title}
            description={opt.description}
            example={opt.example}
            onSelect={() => patch({ organization: opt.value as OrganizationStrategy })}
          />
        ))}
      </div>
      {settings.organization === "date" ? (
        <fieldset className="mt-4">
          <FieldLabel>Date folders</FieldLabel>
          <div className="mt-2 flex gap-3">
            <label className="flex h-11 items-center gap-2 text-sm">
              <input
                type="radio"
                name="dateLayout"
                checked={settings.dateLayout === "yearMonth"}
                onChange={() => patch({ dateLayout: "yearMonth" })}
              />
              Year / Month
            </label>
            <label className="flex h-11 items-center gap-2 text-sm">
              <input
                type="radio"
                name="dateLayout"
                checked={settings.dateLayout === "yearQuarter"}
                onChange={() => patch({ dateLayout: "yearQuarter" })}
              />
              Year / Quarter
            </label>
          </div>
        </fieldset>
      ) : null}
    </WizardChrome>
  );
}

const NAME_STYLES: { value: NamingStyle; label: string; sample: string }[] = [
  { value: "keep", label: "Keep original", sample: "Document1.docx" },
  { value: "title", label: "Title Case", sample: "Project Alpha Budget.docx" },
  { value: "snake", label: "snake_case", sample: "project_alpha_budget.docx" },
  { value: "kebab", label: "kebab-case", sample: "project-alpha-budget.docx" },
  { value: "lower", label: "lowercase", sample: "project alpha budget.docx" },
  { value: "upper", label: "ALL CAPS", sample: "PROJECT ALPHA BUDGET.DOCX" },
];

export function NamingStep() {
  const settings = useDocuStore((s) => s.settings);
  const patch = useDocuStore((s) => s.patchSettings);
  const next = useDocuStore((s) => s.next);
  const back = useDocuStore((s) => s.back);

  return (
    <WizardChrome
      current="naming"
      title="Filename rules"
      subtitle="SortAI suggests the meaning. These rules only control formatting."
      onBack={back}
      onContinue={next}
    >
      <div className="grid gap-6">
        <section>
          <FieldLabel
            hint="SortAI still proposes a semantic name. This setting controls how that name is written."
          >
            File naming
          </FieldLabel>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {NAME_STYLES.map((s) => (
              <label
                key={s.value}
                className="flex h-12 items-center justify-between gap-3 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm"
              >
                <span className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="fileNaming"
                    checked={settings.fileNaming === s.value}
                    onChange={() => patch({ fileNaming: s.value })}
                  />
                  {s.label}
                </span>
                <span className="truncate font-mono text-[11px] text-muted">{s.sample}</span>
              </label>
            ))}
          </div>
        </section>
        <section>
          <FieldLabel>Folder naming</FieldLabel>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {NAME_STYLES.filter((s) => s.value !== "keep").concat({
              value: "keep",
              label: "Keep original",
              sample: "",
            }).map((s) => (
              <label key={s.value} className="flex h-11 items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm">
                <input
                  type="radio"
                  name="folderNaming"
                  checked={settings.folderNaming === s.value}
                  onChange={() => patch({ folderNaming: s.value })}
                />
                {s.label}
              </label>
            ))}
          </div>
        </section>
        <section>
          <FieldLabel hint="When several dates exist, DocuSort records which one was used.">Date in filename</FieldLabel>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {(
              [
                ["none", "No date"],
                ["prefix", "Prefix  2026-09-24_budget.xlsx"],
                ["suffix", "Suffix  budget_2026-09-24.xlsx"],
                ["monthYear", "Month-year  budget_sep_2026.xlsx"],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="flex h-11 items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm">
                <input
                  type="radio"
                  name="datePlace"
                  checked={settings.datePlacement === value}
                  onChange={() => patch({ datePlacement: value as DatePlacement })}
                />
                {label}
              </label>
            ))}
          </div>
        </section>
        <section className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm">
            <FieldLabel>Numbering</FieldLabel>
            <select
              className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3"
              value={settings.numbering}
              onChange={(e) => patch({ numbering: e.target.value as typeof settings.numbering })}
            >
              <option value="disabled">Disabled</option>
              <option value="sequential">Sequential 0001_…</option>
              <option value="category">Category FIN-0001</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm">
            <FieldLabel>Max filename length</FieldLabel>
            <input
              type="number"
              min={24}
              max={120}
              className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3"
              value={settings.maxFilenameLength}
              onChange={(e) => patch({ maxFilenameLength: Number(e.target.value) })}
            />
          </label>
        </section>
      </div>
    </WizardChrome>
  );
}

export function AiStep() {
  const settings = useDocuStore((s) => s.settings);
  const patch = useDocuStore((s) => s.patchSettings);
  const next = useDocuStore((s) => s.next);
  const back = useDocuStore((s) => s.back);

  return (
    <WizardChrome
      current="ai"
      title="SortAI"
      subtitle="On-device document understanding. SortAI never uploads files and cannot change originals."
      onBack={back}
      onContinue={next}
    >
      <div className="grid gap-6">
        <label className="flex items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-4">
          <span>
            <span className="flex items-center gap-1">
              <FieldLabel
                hint="Allows SortAI to analyze readable document content and recommend meaningful filenames, categories, and tags. Processing occurs locally."
              >
                AI content analysis
              </FieldLabel>
            </span>
            <span className="mt-1 block text-sm text-muted">
              Reads supported documents, proposes names and folders, and explains why.
            </span>
          </span>
          <input
            type="checkbox"
            className="mt-1 size-5 accent-fg"
            checked={settings.sortAiEnabled}
            onChange={(e) => patch({ sortAiEnabled: e.target.checked })}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm">
            <FieldLabel hint="90–100% can be pre-accepted. You still review everything before files are copied.">
              Auto-accept threshold
            </FieldLabel>
            <input
              type="number"
              min={50}
              max={100}
              className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3"
              value={settings.autoAcceptThreshold}
              disabled={!settings.sortAiEnabled}
              onChange={(e) => patch({ autoAcceptThreshold: Number(e.target.value) })}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            <FieldLabel hint="Below this score, files go to Review/ unless you override them.">
              Review threshold
            </FieldLabel>
            <input
              type="number"
              min={0}
              max={89}
              className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3"
              value={settings.reviewThreshold}
              disabled={!settings.sortAiEnabled}
              onChange={(e) => patch({ reviewThreshold: Number(e.target.value) })}
            />
          </label>
        </div>
        <section>
          <FieldLabel hint="Deeper analysis takes longer. Quick scan uses names and types only.">
            Performance mode
          </FieldLabel>
          <div className="mt-3 grid gap-2">
            {(
              [
                ["quick", "Quick scan", "Filename, type, size, basic metadata"],
                ["standard", "Standard", "Content extraction, hashing, PII, classification, SortAI"],
                ["deep", "Deep analysis", "Full content, related documents, extra duplicate signals"],
              ] as const
            ).map(([value, title, body]) => (
              <label key={value} className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border bg-surface p-3 text-sm">
                <input
                  type="radio"
                  name="perf"
                  className="mt-1"
                  checked={settings.performance === value}
                  onChange={() => patch({ performance: value as PerformanceMode })}
                />
                <span>
                  <span className="font-medium">{title}</span>
                  <span className="block text-muted">{body}</span>
                </span>
              </label>
            ))}
          </div>
        </section>
        <p className="rounded-[var(--radius-md)] border border-border bg-surface-2 px-3 py-2 text-sm text-muted">
          If SortAI cannot read a file, organization continues with metadata and naming rules. AI is an
          enhancement, not a single point of failure.
        </p>
      </div>
    </WizardChrome>
  );
}

export function PrivacyStep() {
  const settings = useDocuStore((s) => s.settings);
  const patch = useDocuStore((s) => s.patchSettings);
  const startAnalyze = useDocuStore((s) => s.startAnalyze);
  const back = useDocuStore((s) => s.back);

  return (
    <WizardChrome
      current="privacy"
      title="Privacy and safety"
      subtitle="Possible sensitive information is flagged with uncertainty. Values are masked in reports."
      onBack={back}
      onContinue={startAnalyze}
      continueLabel="Analyze files"
    >
      <div className="grid gap-3">
        <ToggleRow
          title="Detect possible PII"
          body="Pattern matching for SSNs, cards, emails, phones, and similar. Never claimed as confirmed."
          checked={settings.piiDetection}
          onChange={(v) => patch({ piiDetection: v })}
        />
        <ToggleRow
          title="Detect duplicates"
          body="SHA-256 hashing plus filename comparison. Exact copies go to Duplicates/."
          checked={settings.duplicateDetection}
          onChange={(v) => patch({ duplicateDetection: v })}
        />
        <ToggleRow
          title="File integrity hashes"
          body="Record original SHA-256 so the organized copy can be verified."
          checked={settings.hashing}
          onChange={(v) => patch({ hashing: v })}
        />
      </div>
      <fieldset className="mt-6">
        <FieldLabel>If possible sensitive information is found</FieldLabel>
        <div className="mt-3 grid gap-2">
          {(
            [
              ["secure", "Move copies to Possible_PII"],
              ["review", "Send copies to Review"],
              ["normal", "Organize normally (still flag in the manifest)"],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="flex h-11 items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm">
              <input
                type="radio"
                name="piiAction"
                checked={settings.piiDefaultAction === value}
                onChange={() => patch({ piiDefaultAction: value })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <p className="mt-6 text-sm text-muted">
        DocuSort will never delete, overwrite, rename, or move the files you dropped. The next step is a
        dry-run preview.
      </p>
    </WizardChrome>
  );
}

function ToggleRow({
  title,
  body,
  checked,
  onChange,
}: {
  title: string;
  body: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-4">
      <span>
        <span className="font-medium">{title}</span>
        <span className="mt-1 block text-sm text-muted">{body}</span>
      </span>
      <input
        type="checkbox"
        className="mt-1 size-5 accent-fg"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  );
}
