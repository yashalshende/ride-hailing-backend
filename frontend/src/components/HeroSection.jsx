import { ArrowRight, Bike, CarFront, ShieldCheck } from "lucide-react";
import DashboardCard from "./DashboardCard";

export default function HeroSection({
  badge = "Live dispatch",
  title,
  description,
  primaryAction,
  secondaryAction,
  stats = [],
}) {
  return (
    <DashboardCard tone="dark" className="hero-route-panel fade-up overflow-hidden p-0">
      <div className="grid gap-8 px-6 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-9">
        <div className="fade-up-delay space-y-6">
          <div className="eyebrow-label inline-flex rounded-full border border-[rgba(46,219,147,0.25)] bg-[rgba(46,219,147,0.1)] px-4 py-2 text-xs font-semibold text-[var(--color-accent)]">
            {badge}
          </div>
          <div className="space-y-4">
            <h1 className="font-display max-w-3xl text-4xl font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-5xl xl:text-6xl">
              {title}
            </h1>
            <p className="max-w-2xl text-base leading-8 text-[var(--color-text-secondary)]">{description}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {primaryAction}
            {secondaryAction}
          </div>

          {stats.length ? (
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[24px] border border-[var(--color-border-dark)] bg-white/4 px-4 py-4 backdrop-blur"
                >
                  <div className="eyebrow-label text-[11px] font-semibold text-[var(--color-text-secondary)]">
                    {stat.label}
                  </div>
                  <div className="font-display mt-3 text-[30px] font-extrabold leading-none tracking-[-0.03em] text-white">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">{stat.hint}</div>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="relative">
          <div className="scan-sweep absolute inset-y-8 left-0 w-24 rounded-full bg-gradient-to-r from-transparent via-[rgba(46,219,147,0.16)] to-transparent blur-lg" />
          <div className="rounded-[32px] border border-[var(--color-border-dark)] bg-[var(--color-surface-strong)] p-5 shadow-[0_28px_70px_-36px_rgba(0,0,0,0.52)]">
            <div className="mb-4 flex flex-wrap gap-2">
              <SignalChip icon={CarFront} label="Sedan online" tone="accent" />
              <SignalChip icon={Bike} label="Bike ready" tone="info" />
              <SignalChip icon={ShieldCheck} label="Ops watching" tone="warning" />
            </div>

            <div className="relative overflow-hidden rounded-[28px] border border-[var(--color-border-dark)] bg-[#0b0d10] p-3 sm:p-4">
              <div className="absolute left-3 top-3 z-10 max-w-[46%] rounded-full border border-white/10 bg-[rgba(20,22,26,0.88)] px-3 py-1.5 text-[11px] font-semibold tracking-[-0.01em] text-white shadow-lg shadow-black/30 sm:left-4 sm:top-4 sm:text-xs">
                Pickup locked
              </div>
              <div className="absolute bottom-3 right-3 z-10 max-w-[52%] rounded-full border border-[rgba(46,219,147,0.2)] bg-[rgba(20,22,26,0.9)] px-3 py-1.5 text-[11px] font-semibold tracking-[-0.01em] text-white shadow-lg shadow-black/30 sm:bottom-4 sm:right-4 sm:text-xs">
                Driver en route
              </div>
              <svg
                viewBox="0 0 480 280"
                className="aspect-[24/14] h-full w-full"
                role="img"
                aria-label="Animated live route showing a pickup point and a driver moving toward the destination"
              >
                <rect x="18" y="22" width="444" height="236" rx="28" fill="#0f1115" />
                <path
                  d="M62 206C120 198 144 156 186 142C233 126 262 161 316 149C365 138 392 97 423 82"
                  fill="none"
                  stroke="#2edb93"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="route-dashes"
                />
                <circle cx="62" cy="206" r="8" fill="#ffffff" />
                <circle cx="423" cy="82" r="8" fill="#2edb93" />
                <circle cx="423" cy="82" r="8" fill="#2edb93" className="route-pulse" />
                <g className="vehicle-drift">
                  <rect x="208" y="132" width="108" height="48" rx="22" fill="#2edb93" />
                  <path d="M224 130L252 102H296L315 130Z" fill="#ffffff" opacity="0.92" />
                  <circle cx="236" cy="186" r="19" fill="#050505" />
                  <circle cx="286" cy="186" r="19" fill="#050505" />
                  <circle cx="236" cy="186" r="10" fill="#d4d4d8" />
                  <circle cx="286" cy="186" r="10" fill="#d4d4d8" />
                </g>
              </svg>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <MiniPanel label="Route state" value="Tracked" />
              <MiniPanel label="Driver ETA" value="4 min" />
              <MiniPanel label="Payment flow" value="Auto" />
            </div>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}

function SignalChip({ icon: Icon, label, tone = "accent" }) {
  const tones = {
    accent: "border-[rgba(46,219,147,0.22)] bg-[rgba(46,219,147,0.08)] text-white",
    info: "border-[rgba(96,165,250,0.2)] bg-[rgba(96,165,250,0.08)] text-white",
    warning: "border-[rgba(242,182,78,0.2)] bg-[rgba(242,182,78,0.08)] text-white",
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

function MiniPanel({ label, value }) {
  return (
    <div className="rounded-[20px] border border-[var(--color-border-dark)] bg-white/4 px-4 py-4">
      <div className="eyebrow-label text-[11px] font-semibold text-[var(--color-text-secondary)]">
        {label}
      </div>
      <div className="font-display mt-2 flex items-center gap-2 text-[20px] font-bold tracking-[-0.02em] text-white">
        {value}
        <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
      </div>
    </div>
  );
}
