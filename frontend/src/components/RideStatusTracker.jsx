import DashboardCard from "./DashboardCard";
import StatusBadge from "./StatusBadge";

const STATUS_STEPS = ["REQUESTED", "ACCEPTED", "ONGOING", "COMPLETED"];
const ACTIVE_STATUSES = new Set(["REQUESTED", "ACCEPTED", "ONGOING"]);

const STEP_LABELS = {
  REQUESTED: "Ride Requested",
  ACCEPTED: "Driver Accepted",
  ONGOING: "Ride in Progress",
  COMPLETED: "Completed",
};

const STEP_DETAILS = {
  REQUESTED: "Waiting for a nearby driver to accept your ride.",
  ACCEPTED: "A driver has been assigned and is on the way.",
  ONGOING: "Your ride is currently in progress.",
  COMPLETED: "Trip finished. Payment was generated automatically.",
};

export default function RideStatusTracker({ ride }) {
  if (!ride) {
    return (
      <DashboardCard tone="light">
        <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Ride status</div>
        <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">No ride in progress</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-600">
          Once a trip is booked, its live status will appear here.
        </p>
      </DashboardCard>
    );
  }

  const activeIndex = STATUS_STEPS.indexOf(ride.status);
  const cancelled = ride?.status === "CANCELLED";
  const isActive = ACTIVE_STATUSES.has(ride.status);

  return (
    <DashboardCard tone="light">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Ride status</div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">
            Trip #{ride.id}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {isActive && (
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-[var(--color-accent)]" />
            </span>
          )}
          <StatusBadge value={ride?.status || "IDLE"} />
        </div>
      </div>

      {/* Progress bar */}
      {!cancelled && activeIndex >= 0 && (
        <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
          <div
            className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-700 ease-out"
            style={{ width: `${((activeIndex + 1) / STATUS_STEPS.length) * 100}%` }}
          />
        </div>
      )}

      <div className="mt-6 space-y-3">
        {STATUS_STEPS.map((step, index) => {
          const complete = !cancelled && index <= activeIndex;
          const current = !cancelled && index === activeIndex;
          return (
            <div
              key={step}
              className={[
                "flex items-start gap-4 rounded-[20px] border px-4 py-3 transition-all duration-300",
                current
                  ? "border-[rgba(151,194,77,0.35)] bg-[rgba(151,194,77,0.07)] shadow-[0_4px_20px_-10px_rgba(151,194,77,0.35)]"
                  : complete
                  ? "border-zinc-200 bg-zinc-50"
                  : "border-zinc-100 bg-white opacity-60",
              ].join(" ")}
            >
              <div
                className={[
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-black mt-0.5",
                  current
                    ? "border-[rgba(151,194,77,0.4)] bg-[rgba(151,194,77,0.15)] text-zinc-950"
                    : complete
                    ? "border-[rgba(151,194,77,0.28)] bg-[rgba(151,194,77,0.1)] text-zinc-950"
                    : "border-zinc-200 bg-zinc-50 text-zinc-400",
                ].join(" ")}
              >
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className={["text-sm font-semibold", complete ? "text-black" : "text-zinc-400"].join(" ")}>
                  {STEP_LABELS[step] || step.replaceAll("_", " ")}
                </div>
                {current && (
                  <div className="mt-1 text-xs leading-5 text-zinc-600">{STEP_DETAILS[step]}</div>
                )}
                {!current && (
                  <div className="mt-1 text-xs text-zinc-400">
                    {complete ? "Done" : "Pending"}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {cancelled ? (
        <div className="mt-5 rounded-[22px] border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          This ride was cancelled before completion.
        </div>
      ) : null}
    </DashboardCard>
  );
}
