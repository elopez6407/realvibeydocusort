import { useMemo, useState } from "react";
import { AlertTriangle, Check, Pencil, ShieldAlert, X } from "lucide-react";
import { Button } from "../ui/button";
import { WizardChrome } from "../wizard-chrome";
import { duplicateLabel } from "@/lib/docusort/duplicates";
import { piiLabel } from "@/lib/docusort/pii";
import { useDocuStore } from "@/lib/docusort/store";
import type { FileRecord, UserDecision } from "@/lib/docusort/types";
import { cn } from "@/lib/utils";

type Filter = "all" | "pii" | "dup" | "review" | "unsupported";

export function PreviewScreen() {
  const records = useDocuStore((s) => s.records);
  const startProcess = useDocuStore((s) => s.startProcess);
  const back = useDocuStore((s) => s.back);
  const setDecision = useDocuStore((s) => s.setDecision);
  const bulkDecision = useDocuStore((s) => s.bulkDecision);
  const piiPromptOpen = useDocuStore((s) => s.piiPromptOpen);
  const setPiiAction = useDocuStore((s) => s.setPiiAction);
  const [filter, setFilter] = useState<Filter>("all");
  const [editing, setEditing] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [acceptAllOpen, setAcceptAllOpen] = useState(false);

  const visible = useMemo(() => {
    return records.filter((r) => {
      if (filter === "pii" && !r.pii.length) return false;
      if (filter === "dup" && r.duplicateStatus === "unique") return false;
      if (filter === "review" && !r.proposedFolder.includes("Review")) return false;
      if (filter === "unsupported" && r.supported) return false;
      if (q) {
        const hay = `${r.originalName} ${r.proposedName} ${r.classification} ${r.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      return true;
    });
  }, [records, filter, q]);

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
        extra={
          <Button variant="secondary" onClick={() => setAcceptAllOpen(true)}>
            Accept all
          </Button>
        }
      >
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center">
          <input
            type="search"
            placeholder="Filter files"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="h-11 flex-1 rounded-[var(--radius-md)] border border-border bg-surface px-3 text-sm"
          />
          <div className="flex flex-wrap gap-1">
            {(
              [
                ["all", `All ${records.length}`],
                ["pii", `Possible PII ${piiCount}`],
                ["dup", "Duplicates"],
                ["review", "Review"],
                ["unsupported", "Unsupported"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                className={cn(
                  "h-11 rounded-full border px-3 text-xs",
                  filter === id ? "border-fg bg-fg text-bg" : "border-border bg-surface text-fg",
                )}
              >
                {label}
              </button>
            ))}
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
              No files match this filter.
            </li>
          ) : null}
        </ul>
      </WizardChrome>

      {acceptAllOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-fg/40 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="accept-all-title">
          <div className="w-full max-w-lg rounded-[var(--radius-xl)] border border-border bg-surface p-5 shadow-panel">
            <p className="flex items-center gap-2 font-medium" id="accept-all-title">
              <ShieldAlert className="size-4 text-warn" />
              Accept all changes?
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Are you sure you would like to accept all changes without reviewing and making changes? DocuSort has done
              the best it can with the files, however there may be mistakes. We highly recommend reviewing the files.
            </p>
            <div className="mt-5 grid gap-2">
              <Button variant="secondary" onClick={() => setAcceptAllOpen(false)}>
                I would like to review the files
              </Button>
              <Button
                onClick={() => {
                  bulkDecision("accept");
                  setAcceptAllOpen(false);
                }}
              >
                I understand the risks and want to accept all changes
              </Button>
            </div>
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
