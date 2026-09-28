import { useCallback, useEffect, useRef, useState } from "react";
import { FileSearch, FolderOpen, Lock, ShieldCheck } from "lucide-react";
import { Button } from "../ui/button";
import { DocuMark } from "../mark";
import { readRecoveryFlag, useDocuStore } from "@/lib/docusort/store";
import { cn } from "@/lib/utils";

export function HomeScreen() {
  const loadFromDrop = useDocuStore((s) => s.loadFromDrop);
  const loadFromInput = useDocuStore((s) => s.loadFromInput);
  const loadSample = useDocuStore((s) => s.loadSample);
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [loadingSample, setLoadingSample] = useState(false);
  const [recovery, setRecovery] = useState<{ name: string; count: number } | null>(null);
  const [pickerReady, setPickerReady] = useState(false);

  useEffect(() => {
    setRecovery(readRecoveryFlag());
    setPickerReady(true);
  }, []);

  const onDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      await loadFromDrop(e.dataTransfer);
    },
    [loadFromDrop],
  );

  return (
    <div className="ds-grid min-h-[calc(100dvh-3.5rem)]">
      <div className="mx-auto flex w-full max-w-4xl flex-col px-4 py-10 sm:py-16">
        <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
          <Lock className="size-3.5" />
          Local-first · originals never move
        </p>
        <div className="flex items-center gap-3">
          <DocuMark className="size-10" />
          <h1 className="font-display text-5xl tracking-tight sm:text-6xl">DocuSort</h1>
        </div>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Organize your files. Understand your documents. Keep your originals safe.
        </p>

        {recovery ? (
          <div className="mt-6 rounded-[var(--radius-lg)] border border-warn/40 bg-surface p-4">
            <p className="font-medium">Recovery available</p>
            <p className="mt-1 text-sm text-muted">
              A previous session with {recovery.count} files in “{recovery.name}” was interrupted.
              Source files were not modified. Drop the folder again to continue, or start over.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={() => {
                sessionStorage.removeItem("docusort-recovery");
                setRecovery(null);
              }}
            >
              Start over
            </Button>
          </div>
        ) : null}

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={cn(
            "mt-10 flex min-h-[240px] flex-col items-center justify-center rounded-[var(--radius-2xl)] border-2 border-dashed bg-surface px-6 py-12 text-center shadow-panel",
            dragging ? "border-fg bg-surface-2" : "border-border-strong",
          )}
        >
          <FolderOpen className="mb-4 size-10 text-ink" />
          <p className="font-display text-2xl">Drop a folder here</p>
          <p className="mt-2 max-w-md text-sm text-muted">
            Files stay in this browser tab. DocuSort reads them locally, proposes a clean copy, and never
            uploads a document.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Button onClick={() => inputRef.current?.click()}>Browse folder</Button>
            <Button
              variant="secondary"
              disabled={loadingSample}
              onClick={async () => {
                setLoadingSample(true);
                try {
                  await loadSample();
                } finally {
                  setLoadingSample(false);
                }
              }}
            >
              {loadingSample ? "Preparing sample…" : "Try a sample messy folder"}
            </Button>
          </div>
          {pickerReady ? (
            <input
              ref={inputRef}
              type="file"
              className="sr-only"
              multiple
              // @ts-expect-error webkitdirectory is non-standard but widely supported
              webkitdirectory=""
              onChange={(e) => {
                if (e.target.files?.length) loadFromInput(e.target.files);
              }}
            />
          ) : null}
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Originals stay put",
              body: "DocuSort only builds a separate organized copy you can download.",
            },
            {
              icon: FileSearch,
              title: "SortAI reads content",
              body: "Names and folders come from what the document actually says — on this device.",
            },
            {
              icon: Lock,
              title: "Private by design",
              body: "No account. No cloud AI. Sensitive values are masked in reports.",
            },
          ].map((item) => (
            <li key={item.title} className="rounded-[var(--radius-lg)] border border-border bg-surface p-4">
              <item.icon className="mb-3 size-5 text-ink" />
              <p className="font-medium">{item.title}</p>
              <p className="mt-1 text-sm text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
