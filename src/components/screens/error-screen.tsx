import { TriangleAlert } from "lucide-react";
import { Button } from "../ui/button";
import { useDocuStore } from "@/lib/docusort/store";

export function ErrorScreen() {
  const error = useDocuStore((s) => s.error);
  const reset = useDocuStore((s) => s.resetSession);
  const startAnalyze = useDocuStore((s) => s.startAnalyze);
  const incoming = useDocuStore((s) => s.incoming);

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-lg flex-col justify-center px-4 text-center">
      <TriangleAlert className="mx-auto size-10 text-danger" />
      <h1 className="mt-4 font-display text-3xl">Something went wrong</h1>
      <p className="mt-3 text-muted">Your original files have not been modified.</p>
      <p className="mt-2 break-words text-sm text-muted">{error}</p>
      <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
        {incoming.length ? (
          <Button onClick={startAnalyze}>Try again</Button>
        ) : null}
        <Button variant="secondary" onClick={reset}>
          Return home
        </Button>
      </div>
    </div>
  );
}
