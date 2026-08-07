import DashboardCard from "./DashboardCard";

export default function RideSummaryCard({ vehicle, estimate, bookingReady }) {
  return (
    <DashboardCard tone="light">
      <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Ride summary</div>
      <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">
        {vehicle ? vehicle.name : "Select a vehicle"}
      </h3>
      <p className="mt-2 text-sm leading-6 text-zinc-600">
        {vehicle
          ? `${vehicle.description} Estimates update as soon as the route and vehicle are set.`
          : "Choose a vehicle and enter the route to review the estimated trip details."}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <SummaryItem label="Estimated fare" value={estimate.priceLabel} />
        <SummaryItem label="Distance" value={estimate.distanceLabel} />
        <SummaryItem label="Duration" value={estimate.durationLabel} />
        <SummaryItem label="Arrival" value={vehicle ? `${vehicle.etaMinutes} min` : "-"} />
        <SummaryItem label="Capacity" value={vehicle ? `${vehicle.capacity} seat${vehicle.capacity > 1 ? "s" : ""}` : "-"} />
        <SummaryItem label="Ready to book" value={bookingReady ? "Yes" : "Not yet"} />
      </div>
    </DashboardCard>
  );
}

function SummaryItem({ label, value }) {
  return (
    <div className="rounded-[22px] border border-zinc-200 bg-zinc-50 p-4">
      <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-zinc-500">{label}</div>
      <div className="mt-2 text-sm font-semibold text-black">{value}</div>
    </div>
  );
}
