import { Button } from "./ui/button";

const STEPS = [
  { id: "organization", label: "Organize" },
  { id: "naming", label: "Naming" },
  { id: "ai", label: "SortAI" },
  { id: "privacy", label: "Privacy" },
  { id: "preview", label: "Preview" },
] as const;

export function WizardChrome({
  current,
  title,
  subtitle,
  children,
  onBack,
  onContinue,
  continueLabel = "Continue",
  continueDisabled,
  extra,
}: {
  current: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  onBack: () => void;
  onContinue: () => void;
  continueLabel?: string;
  continueDisabled?: boolean;
  extra?: React.ReactNode;
}) {
  const idx = STEPS.findIndex((s) => s.id === current);
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <ol className="mb-8 flex gap-2 overflow-x-auto" aria-label="Progress">
        {STEPS.map((step, i) => {
          const state = i < idx ? "done" : i === idx ? "current" : "upcoming";
          return (
            <li key={step.id} className="flex min-w-0 flex-1 items-center gap-2">
              <span
                className={
                  "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs tabular-nums " +
                  (state === "current"
                    ? "border-fg bg-fg text-bg"
                    : state === "done"
                      ? "border-ink text-ink"
                      : "border-border text-muted")
                }
              >
                {i + 1}
              </span>
              <span className={"truncate text-xs " + (state === "current" ? "text-fg" : "text-muted")}>
                {step.label}
              </span>
              {i < STEPS.length - 1 ? <span className="hidden h-px flex-1 bg-border sm:block" /> : null}
            </li>
          );
        })}
      </ol>
      <header className="mb-6 max-w-2xl">
        <h1 className="font-display text-3xl sm:text-4xl">{title}</h1>
        <p className="mt-2 text-muted">{subtitle}</p>
      </header>
      <div className="ds-enter">{children}</div>
      <div className="sticky bottom-0 mt-8 flex flex-col gap-3 border-t border-border bg-bg/95 py-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={onBack}>
            Back
          </Button>
          <Button onClick={onContinue} disabled={continueDisabled}>
            {continueLabel}
          </Button>
        </div>
        {extra ? <div className="flex items-center justify-end">{extra}</div> : null}
      </div>
    </div>
  );
}
