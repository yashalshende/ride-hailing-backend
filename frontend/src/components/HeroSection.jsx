import { Clock3, CreditCard, MapPin, ShieldCheck } from "lucide-react";
import DashboardCard from "./DashboardCard";

export default function HeroSection({
  badge = "Ride operations",
  title,
  description,
  primaryAction,
  secondaryAction,
  stats = [],
}) {
  return (
    <DashboardCard tone="dark" className="hero-route-panel fade-up overflow-hidden p-0">
      <div className="grid gap-8 px-6 py-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:px-8 lg:py-9">
        <div className="fade-up-delay min-w-0 space-y-6">
          <div className="eyebrow-label inline-flex rounded-full border border-[rgba(151,194,77,0.24)] bg-[rgba(151,194,77,0.1)] px-4 py-2 text-xs font-semibold text-[var(--color-accent)]">
            {badge}
          </div>

          <div className="space-y-4">
            <h1 className="font-display max-w-3xl text-4xl font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-5xl xl:text-6xl">
              {title}
            </h1>
            {description ? (
              <p className="max-w-2xl text-base leading-7 text-zinc-200">{description}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-3">
            {primaryAction}
            {secondaryAction}
          </div>

          {stats.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {stats.map((stat) => (
                <HeroStatCard key={stat.label} {...stat} />
              ))}
            </div>
          ) : null}
        </div>

        <div className="subtle-float min-w-0 rounded-[32px] border border-white/10 bg-[var(--color-surface-strong)] p-5 shadow-[0_28px_70px_-36px_rgba(0,0,0,0.52)]">
          <div className="mb-4 flex flex-wrap gap-2">
            <SignalChip icon={MapPin} label="Live route" tone="accent" />
            <SignalChip icon={Clock3} label="Fast dispatch" tone="info" />
            <SignalChip icon={ShieldCheck} label="Tracked lifecycle" tone="warning" />
          </div>

          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0c0d] p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-300">
                  Platform workflow
                </div>
                <div className="mt-2 text-2xl font-bold text-white">From request to payment</div>
              </div>
              <div className="rounded-full border border-[rgba(151,194,77,0.22)] bg-[rgba(151,194,77,0.1)] px-3 py-1 text-xs font-semibold text-[var(--color-accent)]">
                Online
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <RouteStep title="Pickup confirmed" detail="Rider submits the route and vehicle type." />
              <RouteStep title="Driver assigned" detail="Nearby drivers can accept and start the trip." />
              <RouteStep title="Payment generated" detail="Settlement is created automatically after completion." />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <MiniPanel label="Tracking" value="Live" />
              <MiniPanel label="ETA" value="Smart" />
              <MiniPanel label="Payments" value="Automatic" />
            </div>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}

function SignalChip({ icon: Icon, label, tone = "accent" }) {
  const tones = {
    accent: "border-[rgba(151,194,77,0.22)] bg-[rgba(151,194,77,0.08)] text-white",
    info: "border-[rgba(96,165,250,0.2)] bg-[rgba(96,165,250,0.08)] text-white",
    warning: "border-[rgba(245,158,11,0.2)] bg-[rgba(245,158,11,0.08)] text-white",
  };

  return (
    <div
      role="status"
      aria-label={label}
      className={[
        "inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold tracking-[-0.01em]",
        tones[tone],
      ].join(" ")}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </div>
  );
}

function HeroStatCard({ label, value, hint }) {
  const valueText = String(value ?? "");
  const hintText = String(hint ?? "");
  const longValue = valueText.length > 14;

  return (
    <div className="flex min-h-[156px] min-w-0 flex-col rounded-[24px] border border-white/10 bg-white/5 px-5 py-5 backdrop-blur">
      <div className="eyebrow-label text-[11px] font-semibold text-zinc-300">{label}</div>
      <div
        className={[
          "font-display mt-3 break-words font-extrabold tracking-[-0.03em] text-white [overflow-wrap:anywhere]",
          longValue ? "text-[22px] leading-tight sm:text-[24px]" : "text-[28px] leading-tight sm:text-[32px]",
        ].join(" ")}
      >
        {valueText}
      </div>
      {hint ? (
        <div className="mt-auto break-words pt-3 text-sm leading-6 text-zinc-200 [overflow-wrap:anywhere]">
          {hintText}
        </div>
      ) : null}
    </div>
  );
}

function RouteStep({ title, detail }) {
  return (
    <div className="flex gap-4 rounded-[22px] border border-white/8 bg-white/4 px-4 py-4">
      <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
      <div>
        <div className="text-sm font-semibold text-white">{title}</div>
        <div className="mt-1 text-sm leading-6 text-zinc-200">{detail}</div>
      </div>
    </div>
  );
}

function MiniPanel({ label, value }) {
  return (
    <div className="rounded-[20px] border border-white/10 bg-white/4 px-4 py-4">
      <div className="eyebrow-label text-[11px] font-semibold text-zinc-200">{label}</div>
      <div className="font-display mt-2 flex items-center gap-2 text-[18px] font-bold tracking-[-0.02em] text-white">
        {value}
        <CreditCard className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
      </div>
    </div>
  );
}
