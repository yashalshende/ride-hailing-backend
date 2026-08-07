import { Card } from "./ui/card";

export default function DashboardCard({ children, tone = "light", className = "" }) {
  const tones = {
    light:
      "border-[var(--color-border-light)] bg-[var(--color-card-light)] text-black shadow-[0_20px_60px_-38px_rgba(0,0,0,0.22)]",
    dark:
      "border-[var(--color-border-dark)] bg-[var(--color-surface)] text-white shadow-[0_24px_64px_-34px_rgba(0,0,0,0.5)]",
    muted:
      "border-[var(--color-border-dark)] bg-[var(--color-surface-strong)] text-white shadow-[0_24px_64px_-34px_rgba(0,0,0,0.42)]",
  };

  return (
    <Card className={["dashboard-card rounded-[var(--radius-card)] p-6 sm:p-7", tones[tone], className].join(" ")}>
      {children}
    </Card>
  );
}
