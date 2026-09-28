import { cn } from "@/lib/utils";

export function OptionCard({
  selected,
  title,
  description,
  example,
  onSelect,
  name,
  value,
}: {
  selected: boolean;
  title: string;
  description: string;
  example?: string;
  onSelect: () => void;
  name: string;
  value: string;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer flex-col gap-2 rounded-[var(--radius-lg)] border bg-surface p-4 shadow-panel transition-[border-color,background-color] duration-[var(--motion-quick)]",
        selected ? "border-fg" : "border-border hover:border-border-strong",
      )}
    >
      <span className="flex items-start gap-3">
        <input
          type="radio"
          name={name}
          value={value}
          checked={selected}
          onChange={onSelect}
          className="mt-1 size-4 accent-fg"
        />
        <span>
          <span className="block text-sm font-medium">{title}</span>
          <span className="mt-1 block text-sm text-muted">{description}</span>
        </span>
      </span>
      {example ? (
        <pre className="rounded-[var(--radius-sm)] bg-surface-2 px-3 py-2 font-mono text-[11px] leading-relaxed text-fg">
          {example}
        </pre>
      ) : null}
    </label>
  );
}
