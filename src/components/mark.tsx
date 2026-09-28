export function DocuMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <rect x="3" y="6" width="26" height="20" rx="3" className="stroke-fg" strokeWidth="1.6" />
      <path d="M3 11.5h26" className="stroke-fg" strokeWidth="1.6" />
      <path d="M8 6v-1.2c0-.7.5-1.3 1.2-1.3h6.2c.5 0 1 .3 1.2.8L17.2 6" className="stroke-fg" strokeWidth="1.6" />
      <path d="M8 16h10M8 20h7" className="stroke-ink" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
