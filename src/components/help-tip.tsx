import * as Tooltip from "@radix-ui/react-tooltip";
import { CircleHelp } from "lucide-react";

export function HelpTip({
  title,
  children,
}: {
  title: string;
  children: string;
}) {
  return (
    <Tooltip.Provider delayDuration={150}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button
            type="button"
            className="inline-flex size-7 items-center justify-center rounded-[var(--radius-sm)] text-muted hover:bg-surface-2 hover:text-fg"
            aria-label={`About ${title}`}
          >
            <CircleHelp className="size-4" />
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side="top"
            sideOffset={8}
            className="z-50 max-w-xs rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2 text-xs leading-relaxed text-fg shadow-panel"
          >
            <p className="mb-1 font-medium">{title}</p>
            <p className="text-muted">{children}</p>
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

export function FieldLabel({
  children,
  hint,
  hintTitle,
}: {
  children: string;
  hint?: string;
  hintTitle?: string;
}) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-sm font-medium">{children}</span>
      {hint ? <HelpTip title={hintTitle ?? children}>{hint}</HelpTip> : null}
    </div>
  );
}
