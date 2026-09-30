import { useState } from "react";
import { CheckCircle2, FileText, FolderOpen, Home, RotateCcw } from "lucide-react";
import { Button } from "../ui/button";
import { downloadBlob, downloadText } from "@/lib/docusort/output";
import type { OutputNode } from "@/lib/docusort/types";
import { useDocuStore } from "@/lib/docusort/store";

export function CompleteScreen() {
  const output = useDocuStore((s) => s.output);
  const reset = useDocuStore((s) => s.resetSession);
  const setStep = useDocuStore((s) => s.setStep);
  const [view, setView] = useState<"none" | "manifest" | "summary" | "audit">("none");
  const [disclaimerOpen, setDisclaimerOpen] = useState(true);
  if (!output) return null;

  const text =
    view === "manifest" ? output.manifest : view === "summary" ? output.summary : view === "audit" ? output.auditJson : "";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="flex items-center gap-2 text-ok">
        <CheckCircle2 className="size-5" /> Completed
      </p>
      <h1 className="mt-2 font-display text-4xl">Processing complete</h1>
      <p className="mt-2 text-muted">
        A clean organized copy is ready to download. Your original files were not modified.
      </p>
      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Metric label="Files processed" value={useDocuStore.getState().records.length} />
        <Metric label="Files organized" value={output.organized} />
        <Metric label="Possible PII" value={output.pii} />
        <Metric label="Review required" value={output.review} />
        <Metric label="Duplicates" value={output.duplicates} />
        <Metric label="Unsupported" value={output.unsupported} />
      </dl>
      <ul className="mt-6 space-y-1 text-sm text-muted">
        <li>✓ Manifest generated</li>
        <li>✓ Summary generated</li>
        <li>✓ Audit log generated</li>
      </ul>
      <div className="mt-8 grid gap-2 sm:grid-cols-2">
        <Button onClick={() => downloadBlob(output.zipBlob, output.zipName)}>
          <FolderOpen /> Download organized copy
        </Button>
        <Button variant="secondary" onClick={() => setView("manifest")}>
          <FileText /> View manifest
        </Button>
        <Button variant="secondary" onClick={() => setView("summary")}>
          View summary
        </Button>
        <Button variant="secondary" onClick={() => setView("audit")}>
          View audit log
        </Button>
        <Button variant="secondary" onClick={reset}>
          <RotateCcw /> Process another folder
        </Button>
        <Button variant="ghost" onClick={reset}>
          <Home /> Return home
        </Button>
      </div>
      {output.tree.length ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl">Output tree</h2>
          <div className="mt-3 max-h-80 overflow-auto rounded-[var(--radius-lg)] border border-border bg-surface p-4 font-mono text-xs">
            <Tree nodes={output.tree} />
          </div>
        </section>
      ) : null}
      {view !== "none" ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-fg/40 p-4" role="dialog" aria-modal>
          <div className="flex max-h-[85dvh] w-full max-w-3xl flex-col rounded-[var(--radius-xl)] border border-border bg-surface shadow-panel">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <h2 className="font-medium">{view === "manifest" ? "Manifest" : view === "summary" ? "Summary" : "Audit"}</h2>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    downloadText(
                      text,
                      view === "audit" ? "DocuSort_Audit.json" : view === "summary" ? "DocuSort_Summary.txt" : "DocuSort_Manifest.txt",
                      view === "audit" ? "application/json" : "text/plain",
                    )
                  }
                >
                  Download
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setView("none")}>
                  Close
                </Button>
              </div>
            </div>
            <pre className="flex-1 overflow-auto p-4 text-xs leading-relaxed">{text}</pre>
          </div>
        </div>
      ) : null}
      {output.organized > 0 && disclaimerOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-fg/40 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="processing-disclaimer-title"
        >
          <div className="w-full max-w-lg rounded-[var(--radius-xl)] border border-border bg-surface p-5 shadow-panel">
            <h2 id="processing-disclaimer-title" className="font-display text-2xl">
              Are you sure you want to accept all changes?
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              DocuSort is automated and may make mistakes. You can confirm acceptance now or review more files before
              accepting.
            </p>
            <div className="mt-5 grid gap-2">
              <Button onClick={() => setDisclaimerOpen(false)}>
                Confirm and accept all changes
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setDisclaimerOpen(false);
                  setStep("preview");
                }}
              >
                Review more files before accepting
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-4">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="font-display text-3xl tabular-nums">{value}</dd>
    </div>
  );
}

function Tree({ nodes, depth = 0 }: { nodes: OutputNode[]; depth?: number }) {
  return (
    <ul className={depth ? "pl-4" : ""}>
      {nodes.map((n) => (
        <li key={n.name + depth}>
          <span className="text-muted">{n.type === "folder" ? "▸ " : "  "}</span>
          {n.name}
          {n.children ? <Tree nodes={n.children} depth={depth + 1} /> : null}
        </li>
      ))}
    </ul>
  );
}
