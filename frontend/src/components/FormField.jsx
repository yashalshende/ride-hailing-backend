export default function FormField({
  label,
  children,
  error = "",
  hint = "",
  tone = "light",
}) {
  const labelClassName = tone === "dark" ? "text-zinc-100" : "text-zinc-800";
  const metaClassName = tone === "dark" ? "text-zinc-300" : "text-zinc-500";

  return (
    <label className="space-y-2">
      <span className={["block text-sm font-semibold", labelClassName].join(" ")}>{label}</span>
      {children}
      {error ? (
        <span className="block text-xs font-medium text-red-600">{error}</span>
      ) : hint ? (
        <span className={["block text-xs", metaClassName].join(" ")}>{hint}</span>
      ) : null}
    </label>
  );
}
