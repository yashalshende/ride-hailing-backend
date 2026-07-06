export default function EmptyState({ title, description }) {
  return (
    <div className="rounded-[24px] border border-dashed border-zinc-700 bg-zinc-950/70 px-5 py-8 text-center">
      <div className="text-sm font-semibold text-white">{title}</div>
      <div className="mt-2 text-sm text-zinc-400">{description}</div>
    </div>
  );
}
