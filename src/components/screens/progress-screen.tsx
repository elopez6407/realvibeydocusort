import { Pause, Play, X } from "lucide-react";
import { Button } from "../ui/button";
import { useDocuStore } from "@/lib/docusort/store";

export function ProgressScreen({ mode }: { mode: "analyzing" | "processing" }) {
  const progress = useDocuStore((s) => s.progress);
  const paused = useDocuStore((s) => s.paused);
  const pause = useDocuStore((s) => s.pause);
  const resume = useDocuStore((s) => s.resume);
  const cancel = useDocuStore((s) => s.cancel);
  const total = progress?.total ?? useDocuStore.getState().incoming.length;
  const processed = progress?.processed ?? 0;
  const pct = total ? Math.round((processed / total) * 100) : 8;

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-xl flex-col justify-center px-4 py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">
        {mode === "analyzing" ? "Understanding files" : "Creating organized copy"}
      </p>
      <h1 className="mt-2 font-display text-4xl">
        {paused ? "Paused" : mode === "analyzing" ? "Reading documents" : "Copying safely"}
      </h1>
      <p className="mt-3 text-muted">
        Originals are not being changed. {progress?.stage ?? "Starting…"}
      </p>
      <div className="mt-8">
        <div
          className="h-2 overflow-hidden rounded-full bg-surface-2"
          role="progressbar"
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
          <Stat label="Current" value={progress?.currentFile || "—"} wide />
          <Stat label="Errors" value={progress?.errors ?? 0} />
        </dl>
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

function Stat({ label, value, wide }: { label: string; value: string | number; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2" : ""}>
      <dt className="text-muted">{label}</dt>
      <dd className="truncate font-mono text-sm tabular-nums">{value}</dd>
    </div>
  );
}
