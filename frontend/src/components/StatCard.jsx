import { Card } from "./ui/card";

export default function StatCard({ label, value, hint }) {
  return (
    <Card className="dashboard-card fade-up rounded-[22px] border-[var(--color-border-light)] bg-[var(--color-card-light)] p-5 text-black shadow-[0_20px_50px_-38px_rgba(0,0,0,0.2)]">
      <div className="eyebrow-label text-[11px] font-semibold text-zinc-500">{label}</div>
      <div className="font-display mt-3 text-[28px] font-extrabold leading-none tracking-[-0.03em] text-black sm:text-[30px]">
        {value}
      </div>
      {hint ? <div className="mt-3 text-sm leading-6 text-zinc-600">{hint}</div> : null}
    </Card>
  );
}
