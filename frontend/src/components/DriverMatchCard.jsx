import DashboardCard from "./DashboardCard";
import StatusBadge from "./StatusBadge";

export default function DriverMatchCard({ ride }) {
  if (!ride) {
    return (
      <DashboardCard tone="light">
        <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Driver match</div>
        <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">No active ride</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-600">
          Driver assignment details appear here after a ride request is created.
        </p>
      </DashboardCard>
    );
  }

  const matched = Boolean(ride?.driverId);

  return (
    <DashboardCard tone="light">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Driver match</div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">
            {matched ? ride.driverName : "Looking for a nearby driver"}
          </h3>
        </div>
        <StatusBadge value={matched ? "MATCHED" : ride?.status || "PENDING"} tone={matched ? "success" : "info"} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Detail label="Vehicle" value={ride?.driverVehicleNo || "Pending assignment"} />
        <Detail label="Vehicle type" value={ride?.driverVehicleType?.replaceAll("_", " ") || "Pending assignment"} />
        <Detail label="Pickup" value={ride?.pickupAddress || "-"} />
        <Detail label="Destination" value={ride?.dropAddress || "-"} />
      </div>
    </DashboardCard>
  );
}

function Detail({ label, value }) {
  return (
    <div className="rounded-[22px] border border-zinc-200 bg-zinc-50 p-4">
      <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-zinc-500">{label}</div>
      <div className="mt-2 text-sm font-semibold text-black">{value}</div>
    </div>
  );
}
