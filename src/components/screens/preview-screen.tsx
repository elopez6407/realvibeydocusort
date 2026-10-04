import { useMemo, useState } from "react";
import { AlertTriangle, Check, Pencil, ShieldAlert, X } from "lucide-react";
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
  const startProcess = useDocuStore((s) => s.startProcess);
  const back = useDocuStore((s) => s.back);
  const setDecision = useDocuStore((s) => s.setDecision);
  const piiPromptOpen = useDocuStore((s) => s.piiPromptOpen);
  const setPiiAction = useDocuStore((s) => s.setPiiAction);
  const [editing, setEditing] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [askQ, setAskQ] = useState("");

  const askMatches = useMemo(() => {
    if (!askQ.trim()) return [];
    return askFiles(records, askQ);
  }, [records, askQ]);

  const visible = useMemo(() => {
    const keyset = new Set(askMatches.map((m) => m.id));
    return records.filter((r) => {
      if (askQ.trim()) {
        if (!keyset.has(r.id)) return false;
      }
      if (q) {
        const hay = `${r.originalName} ${r.proposedName} ${r.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      return true;
    });
  }, [askMatches, askQ, q, records]);

  const piiCount = records.filter((r) => r.pii.length).length;

  return (
    <>
      <WizardChrome
        current="preview"
        title="Review proposed changes"
        subtitle="Nothing has been written yet. Accept, edit, or keep originals. Then DocuSort builds a separate copy."
        onBack={back}
        onContinue={startProcess}
        continueLabel="Process files"
      >
        <div className="mb-4 grid gap-3 lg:grid-cols-[1.1fr_1.3fr]">
          <input
            type="search"
            aria-label="Search files by name or tag"
            placeholder="Search by file name or tag"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="h-11 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm"
          />
          <div className="rounded-[var(--radius-md)] border border-border bg-surface p-2">
            <label className="mb-1 block text-[10px] uppercase tracking-wide text-muted">Ask Your Files</label>
            <input
              type="search"
              aria-label="Ask Your Files"
              placeholder="e.g. show me electrical invoices"
              value={askQ}
              onChange={(e) => setAskQ(e.target.value)}
              className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-bg px-3 text-sm"
            />
            {askQ.trim() ? (
              <p className="mt-2 text-xs text-muted">
                {askMatches.length ? `${askMatches[0].reason} (${askMatches.length} result${askMatches.length === 1 ? "" : "s"})` : "No direct matches found."}
              </p>
            ) : null}
          </div>
        </div>
        <ul className="grid gap-3">
          {visible.map((rec) => (
            <FileCard
              key={rec.id}
              rec={rec}
              editing={editing === rec.id}
              onEdit={() => setEditing(rec.id)}
              onCloseEdit={() => setEditing(null)}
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
  onEdit,
  onCloseEdit,
  onDecision,
}: {
  rec: FileRecord;
  editing: boolean;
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
            {rec.tags.slice(0, 4).map((t) => (
              <Chip key={t}>#{t}</Chip>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">
            <span className="font-medium text-fg">Summary:</span> {summarizeDocument(rec.extractedText ?? "", rec.originalName, rec.classification)}
          </p>
          {rec.reasons.length ? (
            <ul className="mt-3 list-disc pl-4 text-sm text-muted">
              {rec.reasons.slice(0, 4).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          ) : null}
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
