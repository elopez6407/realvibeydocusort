import { useMemo, useState } from "react";
import { AlertTriangle, Check, CircleCheck, Pencil, ShieldAlert, X } from "lucide-react";
import { Button } from "../ui/button";
import { WizardChrome } from "../wizard-chrome";
import { askFiles } from "@/lib/docusort/ask";
import { duplicateLabel } from "@/lib/docusort/duplicates";
import { piiLabel } from "@/lib/docusort/pii";
import { summarizeDocument } from "@/lib/docusort/summary";
import { useDocuStore } from "@/lib/docusort/store";
import type { FileRecord, UserDecision } from "@/lib/docusort/types";
import { cn } from "@/lib/utils";

export function PreviewScreen() {
  const records = useDocuStore((s) => s.records);
  const finishAnalysis = useDocuStore((s) => s.finishAnalysis);
  const analyzeRemaining = useDocuStore((s) => s.analyzeRemaining);
  const back = useDocuStore((s) => s.back);
  const setDecision = useDocuStore((s) => s.setDecision);
  const piiPromptOpen = useDocuStore((s) => s.piiPromptOpen);
  const setPiiAction = useDocuStore((s) => s.setPiiAction);
  const analysisSummary = useDocuStore((s) => s.analysisSummary);
  const resourceMessage = useDocuStore((s) => s.resourceMessage);
  const [editing, setEditing] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [finishDialogOpen, setFinishDialogOpen] = useState(false);

  const askMatches = useMemo(() => {
    const query = searchQuery.trim();
    if (!query) return [];
    return askFiles(
      records.map((record) => ({
        ...record,
        summary: summarizeDocument(record.extractedText ?? "", record.originalName, record.classification),
      })),
      query,
    );
  }, [records, searchQuery]);

  const visible = useMemo(() => {
    const keyset = new Set(askMatches.map((m) => m.id));
    return searchQuery.trim() ? records.filter((record) => keyset.has(record.id)) : records;
  }, [askMatches, records, searchQuery]);
  const askMatchById = useMemo(() => new Map(askMatches.map((match) => [match.id, match])), [askMatches]);

  const piiCount = records.filter((r) => r.pii.length).length;

  return (
    <>
      <WizardChrome
        current="preview"
        title="Review proposed changes"
        subtitle="Nothing has been written yet. Accept, edit, or keep originals. Then DocuSort builds a separate copy."
        onBack={back}
        onContinue={() => setFinishDialogOpen(true)}
        continueLabel="Finish analysis"
        continueDisabled={!analysisSummary}
      >
        {analysisSummary ? (
          <section className="mb-5 rounded-[var(--radius-lg)] border border-border bg-surface p-4" aria-label="Analysis summary">
            <p className="flex items-center gap-2 font-medium">
              <CircleCheck className="size-4 text-ok" /> Analysis summary
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              <Metric label="Fully analyzed" value={analysisSummary.analyzed} />
              <Metric label="Partial" value={analysisSummary.partial} />
              <Metric label="Skipped" value={analysisSummary.skipped} />
              <Metric label="Errors" value={analysisSummary.errors} />
            </dl>
            <p className="mt-3 text-xs text-muted">
              {analysisSummary.unprocessed} {analysisSummary.unprocessed === 1 ? "file remains" : "files remain"} pending. Review the results below before processing, or analyze the remaining files again.
            </p>
            {resourceMessage ? <p className="mt-3 rounded border border-border bg-surface-2 px-3 py-2 text-xs text-muted">{resourceMessage}</p> : null}
          </section>
        ) : null}
        <div className="mb-4">
          <input
            type="search"
            aria-label="Search or ask your files"
            placeholder="Search names, document text, categories, tags, or ask a question"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-12 w-full rounded-[var(--radius-md)] border border-border bg-surface px-4 text-sm"
          />
          <p className="mt-2 text-xs text-muted" aria-live="polite">
            {searchQuery.trim()
              ? `${visible.length} matching document${visible.length === 1 ? "" : "s"}. Results are matched locally against filenames, extracted text, summaries, categories, and tags.`
              : "Search your local documents or ask a question, such as “show me electrical invoices”."}
          </p>
        </div>
        <ul className="grid gap-3">
          {visible.map((rec) => (
            <FileCard
              key={rec.id}
              rec={rec}
              editing={editing === rec.id}
              onEdit={() => setEditing(rec.id)}
              onCloseEdit={() => setEditing(null)}
              matchReason={askMatchById.get(rec.id)?.reason}
              onDecision={(d, extra) => {
                setDecision(rec.id, d, extra);
                if (d !== "edit") setEditing(null);
              }}
            />
          ))}
          {visible.length === 0 ? (
            <li className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 text-sm text-muted">
              No files match this search.
            </li>
          ) : null}
        </ul>
      </WizardChrome>

      {finishDialogOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-fg/40 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="finish-title">
          <div className="w-full max-w-lg rounded-[var(--radius-xl)] border border-border bg-surface p-5 shadow-panel">
            <h2 id="finish-title" className="font-display text-2xl">Finish analysis?</h2>
            <p className="mt-2 text-sm text-muted">
              {analysisSummary?.unprocessed ? `${analysisSummary.unprocessed} ${analysisSummary.unprocessed === 1 ? "file is" : "files are"} still pending.` : "All files have been analyzed or explicitly skipped."}
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <Button onClick={finishAnalysis}>Continue to processing</Button>
              <Button variant="secondary" onClick={() => setFinishDialogOpen(false)}>Review results</Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setFinishDialogOpen(false);
                  void analyzeRemaining();
                }}
                disabled={!analysisSummary?.unprocessed}
              >
                Analyze remaining files
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted">Processing does not change original files. Review decisions are still available before the organized copy is written.</p>
          </div>
        </div>
      ) : null}
      {piiPromptOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-fg/40 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="pii-title">
          <div className="w-full max-w-md rounded-[var(--radius-xl)] border border-border bg-surface p-5 shadow-panel">
            <p className="flex items-center gap-2 font-medium" id="pii-title">
              <ShieldAlert className="size-4 text-warn" />
              Possible sensitive information detected
            </p>
            <p className="mt-2 text-sm text-muted">
              {piiCount} {piiCount === 1 ? "file may" : "files may"} contain sensitive information. Values are
              masked. Originals remain untouched.
            </p>
            <div className="mt-4 grid gap-2">
              <Button onClick={() => setPiiAction("secure", true)}>Move copies to Possible_PII</Button>
              <Button variant="secondary" onClick={() => setPiiAction("review", true)}>
                Send copies to Review
              </Button>
              <Button variant="ghost" onClick={() => setPiiAction("normal", true)}>
                Organize normally
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function FileCard({
  rec,
  editing,
  matchReason,
  onEdit,
  onCloseEdit,
  onDecision,
}: {
  rec: FileRecord;
  editing: boolean;
  matchReason?: string;
  onEdit: () => void;
  onCloseEdit: () => void;
  onDecision: (d: UserDecision, extra?: { name?: string; folder?: string }) => void;
}) {
  const [name, setName] = useState(rec.proposedName);
  const [folder, setFolder] = useState(rec.proposedFolder);
  const conf = rec.ai.confidence;
  return (
    <li className="rounded-[var(--radius-lg)] border border-border bg-surface p-4 shadow-panel">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-xs uppercase tracking-wide text-muted">Before</p>
          <p className="truncate font-mono text-sm">{rec.relativePath}</p>
          <p className="mt-3 text-xs uppercase tracking-wide text-muted">After</p>
          <p className="truncate font-mono text-sm">{rec.userDecision === "ignore" ? "(will not be copied)" : rec.proposedPath}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <Chip>{rec.classification}</Chip>
            <Chip>{rec.ai.engine === "ollama" ? "AI-generated" : "Rule-based"}</Chip>
            <Chip>
              {conf}% {conf >= 90 ? "high confidence" : conf >= 60 ? "review" : "low confidence"}
            </Chip>
            {rec.pii.length ? (
              <Chip warn>
                <AlertTriangle className="size-3" /> Possible PII
              </Chip>
            ) : null}
            {rec.duplicateStatus !== "unique" ? <Chip>{duplicateLabel(rec.duplicateStatus)}</Chip> : null}
            {!rec.supported ? <Chip warn>Unsupported</Chip> : null}
            {rec.metadata.ocrEngine ? (
              <Chip warn={Number(rec.metadata.ocrConfidence ?? 0) < 55}>
                OCR {rec.metadata.ocrConfidence}% confidence; verify text
              </Chip>
            ) : null}
            {rec.metadata.extractionError ? <Chip warn>Extraction {rec.metadata.extractionError}</Chip> : null}
            {rec.metadata.tagMetadata ? <Chip>{rec.metadata.tagMetadata}</Chip> : null}
            {rec.tags.slice(0, 4).map((t) => (
              <Chip key={t}>#{t}</Chip>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">
            <span className="font-medium text-fg">Summary:</span> {summarizeDocument(rec.extractedText ?? "", rec.originalName, rec.classification)}
          </p>
          {rec.entities?.length ? (
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
              {rec.entities.map((entity) => (
                <li key={`${entity.kind}:${entity.value}`}>
                  <span className="font-medium text-fg">{entity.kind}:</span> {entity.value}
                </li>
              ))}
            </ul>
          ) : null}
          {rec.reasons.length ? (
            <ul className="mt-3 list-disc pl-4 text-sm text-muted">
              {rec.reasons.slice(0, 4).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          ) : null}
          {matchReason ? <p className="mt-2 text-xs text-muted">Search match: {matchReason}</p> : null}
          {rec.pii.length ? (
            <ul className="mt-2 text-xs text-muted">
              {rec.pii.map((p) => (
                <li key={p.masked + p.kind}>
                  {piiLabel(p.kind)}: {p.masked} ({p.confidence})
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-1 lg:w-44 lg:flex-col">
          <Mini action="Accept" icon={Check} current={rec.userDecision === "accept"} onClick={() => onDecision("accept")} />
          <Mini action="Edit" icon={Pencil} current={rec.userDecision === "edit"} onClick={onEdit} />
          <Mini action="Keep original" current={rec.userDecision === "keepOriginal"} onClick={() => onDecision("keepOriginal")} />
          <Mini action="Reject name" current={rec.userDecision === "reject"} onClick={() => onDecision("reject")} />
          <Mini action="Ignore" icon={X} current={rec.userDecision === "ignore"} onClick={() => onDecision("ignore")} />
        </div>
      </div>
      {editing ? (
        <form
          className="mt-4 grid gap-2 border-t border-border pt-4"
          onSubmit={(e) => {
            e.preventDefault();
            onDecision("edit", { name, folder });
            onCloseEdit();
          }}
        >
          <label className="text-xs text-muted">
            Proposed filename
            <input
              className="mt-1 h-11 w-full rounded-[var(--radius-sm)] border border-border bg-bg px-3 font-mono text-sm"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="text-xs text-muted">
            Proposed folder
            <input
              className="mt-1 h-11 w-full rounded-[var(--radius-sm)] border border-border bg-bg px-3 font-mono text-sm"
              value={folder}
              onChange={(e) => setFolder(e.target.value)}
            />
          </label>
          <div className="flex gap-2">
            <Button size="sm" type="submit">
              Save
            </Button>
            <Button size="sm" variant="secondary" type="button" onClick={onCloseEdit}>
              Cancel
            </Button>
          </div>
        </form>
      ) : null}
    </li>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 font-mono text-lg tabular-nums">{value}</dd>
    </div>
  );
}

function Chip({ children, warn }: { children: React.ReactNode; warn?: boolean }) {
  return (
    <span
      className={
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 " +
        (warn ? "border-warn/40 text-warn" : "border-border text-muted")
      }
    >
      {children}
    </span>
  );
}

function Mini({
  action,
  icon: Icon,
  current,
  onClick,
}: {
  action: string;
  icon?: typeof Check;
  current: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-1 rounded-[var(--radius-sm)] border px-2 text-xs",
        current ? "border-fg bg-fg text-bg" : "border-border bg-bg hover:bg-surface-2",
      )}
    >
      {Icon ? <Icon className="size-3.5" /> : null}
      {action}
    </button>
  );
}
