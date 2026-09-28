import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { downloadText } from "@/lib/docusort/output";
import { useDocuStore } from "@/lib/docusort/store";

export const Route = createFileRoute("/history")({ component: HistoryPage });

function HistoryPage() {
  const history = useDocuStore((s) => s.history);
  const [open, setOpen] = useState<string | null>(null);
  const entry = history.find((h) => h.id === open);

  return (
    <AppShell title="History">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <p className="text-sm">
          <Link to="/" className="text-ink underline-offset-2 hover:underline">
            Home
          </Link>
        </p>
        <h1 className="mt-4 font-display text-4xl">Processing history</h1>
        <p className="mt-2 text-muted">Local only. Open a past manifest without exposing original files.</p>
        {history.length === 0 ? (
          <p className="mt-10 rounded-[var(--radius-lg)] border border-border bg-surface p-6 text-sm text-muted">
            No sessions yet. Process a folder to record a manifest, summary, and audit log here.
          </p>
        ) : (
          <ul className="mt-8 grid gap-3">
            {history.map((h) => (
              <li key={h.id} className="rounded-[var(--radius-lg)] border border-border bg-surface p-4">
                <p className="font-medium">
                  {new Date(h.finishedAt).toLocaleString(undefined, { dateStyle: "long", timeStyle: "short" })}
                </p>
                <p className="text-sm text-muted">
                  {h.fileCount} files · {h.strategy} · {h.pii} possible PII · {h.status}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="sm" variant="secondary" onClick={() => setOpen(h.id)}>
                    View manifest
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => downloadText(h.summary, "DocuSort_Summary.txt")}
                  >
                    Summary
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {entry ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-fg/40 p-4" role="dialog" aria-modal>
            <div className="flex max-h-[85dvh] w-full max-w-3xl flex-col rounded-[var(--radius-xl)] border border-border bg-surface">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <h2 className="font-medium">Manifest · {entry.folderName}</h2>
                <Button size="sm" variant="ghost" onClick={() => setOpen(null)}>
                  Close
                </Button>
              </div>
              <pre className="overflow-auto p-4 text-xs">{entry.manifest}</pre>
            </div>
          </div>
        ) : null}
      </div>
    </AppShell>
  );
}
