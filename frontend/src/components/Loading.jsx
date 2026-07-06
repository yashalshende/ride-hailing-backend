export default function Loading({ label = "Loading live data", compact = false }) {
  return (
    <div
      className={[
        "loading-shimmer rounded-[24px] border border-zinc-800 bg-zinc-950/80 text-zinc-200",
        compact ? "px-4 py-3 text-sm" : "px-5 py-8",
      ].join(" ")}
    >
      <div className="flex items-center justify-center gap-3">
        <div className="loading-dots flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          <span className="h-2 w-2 rounded-full bg-white" />
          <span className="h-2 w-2 rounded-full bg-sky-300" />
        </div>
        <span>{label}</span>
      </div>
    </div>
  );
}
