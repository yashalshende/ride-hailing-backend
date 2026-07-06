export default function DashboardCard({ children, tone = "light", className = "" }) {
  const tones = {
    light:
      "border bg-[var(--color-card-light)] text-black shadow-[0_20px_60px_-32px_rgba(0,0,0,0.28)] border-[var(--color-border-light)]",
    dark:
      "border bg-[var(--color-surface)] text-white shadow-[0_24px_64px_-34px_rgba(0,0,0,0.5)] border-[var(--color-border-dark)]",
    muted:
      "border bg-[var(--color-surface-strong)] text-white shadow-[0_24px_64px_-34px_rgba(0,0,0,0.42)] border-[var(--color-border-dark)]",
  };

  return (
    <section className={["dashboard-card rounded-[var(--radius-card)] p-6 sm:p-8", tones[tone], className].join(" ")}>
      {children}
    </section>
  );
}
