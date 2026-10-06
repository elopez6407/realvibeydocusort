import { Pause, Play, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "../ui/button";
import { useDocuStore } from "@/lib/docusort/store";

const statusMessages = [
  "Good things take time. We're organizing your files now.",
  "Your computer is working hard behind the scenes.",
  "We're analyzing document contents.",
  "We're generating categories and tags.",
  "We're building your search index.",
  "We're creating summaries.",
  "We're searching for duplicate files.",
  "We're extracting useful information.",
  "Almost there. Thanks for your patience.",
];

const analyzingTips = [
  "Analysis time depends on file count and size. Scanned PDFs and images take longer because DocuSort has to read their pages with OCR.",
  "For a faster filename-and-metadata pass next time, choose Quick scan before starting. It skips content extraction, hashing, PII checks, and SortAI.",
  "Standard analysis reads document content for richer suggestions. Deep analysis also looks for related documents and may take longer.",
  "When Ollama is enabled, analysis speed depends on your computer and selected model. A smaller local model may respond faster.",
  "You can pause and resume analysis safely. DocuSort leaves your original files unchanged.",
];

const processingTips = [
  "Copying time depends on file sizes and the speed of the destination drive.",
  "Make sure the destination has enough free space for a separate organized copy.",
  "DocuSort copies files into the organized output; it does not move or rename your originals.",
  "Large files can take longer to copy even when analysis has finished.",
];

export function ProgressScreen({ mode }: { mode: "analyzing" | "processing" }) {
  const settings = useDocuStore((s) => s.settings);
  const progress = useDocuStore((s) => s.progress);
  const paused = useDocuStore((s) => s.paused);
  const pause = useDocuStore((s) => s.pause);
  const resume = useDocuStore((s) => s.resume);
  const cancel = useDocuStore((s) => s.cancel);
  const tips = mode === "analyzing" ? analyzingTips : processingTips;
  const total = progress?.total ?? useDocuStore.getState().incoming.length;
  const processed = progress?.processed ?? 0;
  const pct = total ? Math.round((processed / total) * 100) : 8;
  const [messageIndex, setMessageIndex] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const startedAt = useRef(Date.now());

  useEffect(() => {
    const interval = window.setInterval(() => setMessageIndex((i) => (i + 1) % statusMessages.length), 3500);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => setTipIndex((i) => (i + 1) % tips.length), 7000);
    return () => window.clearInterval(interval);
  }, [tips]);

  const performanceModeActive = settings.performance === "deep" || settings.cpu !== "low" || settings.memory !== "conservative";
  const statusText = useMemo(() => statusMessages[messageIndex], [messageIndex]);
  const tipText = useMemo(() => tips[tipIndex % tips.length], [tipIndex, tips]);
  const estimatedRemaining = progress?.estimatedRemainingMs != null
    ? formatDuration(progress.estimatedRemainingMs)
    : processed > 0 && processed < total
      ? formatDuration(((Date.now() - startedAt.current) / processed) * (total - processed))
      : processed >= total && total > 0
        ? "Less than a minute"
        : "Calculating…";
  const speed = progress?.speed != null ? `${progress.speed} files/sec` : "—";

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-xl flex-col justify-center px-4 py-16">
      {performanceModeActive ? (
        <div className="mb-5 rounded-[var(--radius-md)] border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-100">
          <p className="font-semibold">⚡ Performance Mode Active</p>
          <p className="mt-1 text-xs">DocuSort is temporarily using additional system resources to speed up file analysis and organization.</p>
        </div>
      ) : null}
      <p className="text-xs uppercase tracking-[0.2em] text-muted">
        {mode === "analyzing" ? "Understanding files" : "Creating organized copy"}
      </p>
      <h1 className="mt-2 font-display text-4xl">
        {paused ? "Paused" : mode === "analyzing" ? "Reading documents" : "Copying safely"}
      </h1>
      <div className="mt-3 rounded-[var(--radius-md)] border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-950 dark:text-amber-100">
        <p className="font-semibold">Resource and heat notice</p>
        <p className="mt-1 text-xs leading-relaxed">
          DocuSort is using CPU, memory, storage, and, when enabled, local AI resources while it works. Large jobs can make the laptop warmer, cause fans to run louder, and slow down other apps. This is expected while processing; keep the laptop in a safe, well-ventilated area and avoid placing it on a soft surface.
        </p>
      </div>
      <p className="mt-3 text-sm text-fg/90" role="status" aria-live="polite">{statusText}</p>
      <div className="mt-8">
        <div
          className="h-2 overflow-hidden rounded-full bg-surface-2"
          role="progressbar"
          aria-label="File processing progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <div
            className="h-full bg-fg transition-[width] duration-[var(--motion-fast)]"
            style={{ width: `${Math.max(4, pct)}%` }}
          />
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <Stat label="Processed" value={processed} />
          <Stat label="Remaining" value={progress?.remaining ?? total} />
          <Stat label="Estimated time remaining (approx.)" value={estimatedRemaining} wide />
          <Stat label="Current" value={progress?.currentFile || "—"} wide />
          <Stat label="Errors" value={progress?.errors ?? 0} />
          <Stat label="Processing speed" value={speed} />
          <Stat label="Estimated time remaining" value={estimatedRemaining} />
          <Stat label="Stage" value={progress?.stage || "Starting…"} wide />
        </dl>
      </div>
      <div className="mt-6 rounded-[var(--radius-md)] border border-border bg-surface px-4 py-3 text-sm text-muted">
        <span className="font-medium text-fg">{mode === "analyzing" ? "Analysis tip:" : "Copy tip:"}</span> {tipText}
        <p className="mt-2 text-xs">Thank you for your patience while DocuSort works.</p>
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        {mode === "analyzing" ? (
          paused ? (
            <Button onClick={resume}>
              <Play /> Resume
            </Button>
          ) : (
            <Button variant="secondary" onClick={pause}>
              <Pause /> Pause
            </Button>
          )
        ) : null}
        <Button
          variant="danger"
          onClick={() => {
            cancel();
            if (mode === "processing") useDocuStore.setState({ step: "preview" });
            else useDocuStore.setState({ step: "privacy" });
          }}
        >
          <X /> Cancel
        </Button>
      </div>
    </div>
  );
}

function formatDuration(milliseconds: number): string {
  const seconds = Math.max(1, Math.ceil(milliseconds / 1000));
  if (seconds < 60) return "Less than a minute";
  const minutes = Math.ceil(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"}`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h ${remainingMinutes}m remaining`;
}

function Stat({ label, value, wide }: { label: string; value: string | number; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2" : ""}>
      <dt className="text-muted">{label}</dt>
      <dd className="truncate font-mono text-sm tabular-nums">{value}</dd>
    </div>
  );
}
