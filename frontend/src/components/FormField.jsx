export default function FormField({ label, children }) {
  return (
    <label className="space-y-2">
      <span className="block text-sm font-semibold text-zinc-800">{label}</span>
      {children}
    </label>
  );
}
