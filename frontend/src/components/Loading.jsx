export default function Loading({ label = "Loading data", compact = false }) {
  return (
    <div
      className={[
        "loading-shimmer rounded-[22px] border border-zinc-200 bg-zinc-50 text-zinc-700",
        compact ? "px-4 py-3 text-sm" : "px-5 py-8",
      ].join(" ")}
    >
      <div className="flex items-center justify-center gap-3">
        <div className="loading-dots flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
          <span className="h-2 w-2 rounded-full bg-zinc-300" />
          <span className="h-2 w-2 rounded-full bg-zinc-500" />
        </div>
        <span>{label}</span>
      </div>
    </div>
  );
}
