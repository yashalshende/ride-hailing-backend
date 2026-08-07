export default function EmptyState({ title, description }) {
  return (
    <div className="rounded-[22px] border border-dashed border-zinc-300 bg-zinc-50 px-5 py-8 text-center">
      <div className="text-sm font-semibold text-zinc-900">{title}</div>
      {description ? <div className="mt-2 text-sm leading-6 text-zinc-500">{description}</div> : null}
    </div>
  );
}
