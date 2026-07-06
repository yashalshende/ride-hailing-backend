import { statusTone, titleize } from "../lib/format";

export default function StatusBadge({ value, tone }) {
  const palette = {
    success: "border-emerald-400/24 bg-emerald-400/12 text-emerald-950",
    info: "border-sky-400/26 bg-sky-400/14 text-sky-950",
    warning: "border-amber-400/28 bg-amber-300/28 text-amber-950",
    danger: "border-red-400/24 bg-red-400/14 text-red-950",
    neutral: "border-zinc-300 bg-zinc-100 text-zinc-700",
  };

  const resolvedTone = tone || statusTone(value);
  const label = titleize(String(value));

  return (
    <span
      aria-label={`Current status ${label}`}
      className={[
        "inline-flex rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em]",
        palette[resolvedTone] || palette.neutral,
      ].join(" ")}
    >
      {label}
    </span>
  );
}
