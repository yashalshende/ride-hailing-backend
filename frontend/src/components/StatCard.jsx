export default function StatCard({ label, value, hint }) {
  return (
    <div className="dashboard-card rounded-[24px] border border-[var(--color-border-light)] bg-[var(--color-card-light)] p-5 text-black shadow-[0_20px_50px_-32px_rgba(0,0,0,0.24)]">
      <div className="eyebrow-label text-[11px] font-semibold text-zinc-500">{label}</div>
      <div className="font-display mt-3 text-[30px] font-extrabold leading-none tracking-[-0.03em] text-black">
        {value}
      </div>
      <div className="mt-3 text-sm leading-6 text-zinc-600">{hint}</div>
    </div>
  );
}
