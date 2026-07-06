import { useState } from "react";
import { formatDate, formatMoney } from "../../lib/format";
import ActionButton from "../ActionButton";
import DataTable from "../DataTable";
import StatusBadge from "../StatusBadge";

const inputClassName =
  "h-9 rounded-xl border border-zinc-200 bg-white px-3 text-sm text-black outline-none transition placeholder:text-zinc-400 focus:border-zinc-900";

export default function RideList({
  title,
  description,
  rides,
  loading,
  emptyTitle,
  emptyDescription,
  onAccept,
  onStart,
  onComplete,
  onCancel,
}) {
  const [completeForms, setCompleteForms] = useState({});

  return (
    <DataTable
      title={title}
      description={description}
      rows={rides}
      loading={loading}
      emptyTitle={emptyTitle}
      emptyDescription={emptyDescription}
      columns={[
        {
          header: "Ride",
          render: (ride) => (
            <div>
              <div className="font-semibold text-black">#{ride.id}</div>
              <div className="text-xs text-zinc-500">{formatDate(ride.requestedAt)}</div>
            </div>
          ),
        },
        {
          header: "Status",
          render: (ride) => <StatusBadge value={ride.status} />,
        },
        {
          header: "Route",
          render: (ride) => (
            <div className="space-y-1">
              <div className="font-medium text-black">{ride.pickupAddress}</div>
              <div className="text-xs text-zinc-500">to {ride.dropAddress}</div>
            </div>
          ),
        },
        {
          header: "People",
          render: (ride) => (
            <div className="space-y-1">
              <div className="text-sm font-medium text-black">{ride.riderName || "Rider pending"}</div>
              <div className="text-xs text-zinc-500">
                {ride.driverName ? `${ride.driverName} • ${ride.driverVehicleNo || "vehicle pending"}` : "Driver not assigned"}
              </div>
            </div>
          ),
        },
        {
          header: "Fare",
          render: (ride) => formatMoney(ride.finalFare),
        },
        {
          header: "Actions",
          render: (ride) => renderRideActions({
            ride,
            onAccept,
            onStart,
            onComplete,
            onCancel,
            completeForms,
            setCompleteForms,
          }),
        },
      ]}
    />
  );
}

function renderRideActions({
  ride,
  onAccept,
  onStart,
  onComplete,
  onCancel,
  completeForms,
  setCompleteForms,
}) {
  const form = completeForms[ride.id] || {
    actualDistanceKm: String(ride.estimatedDistanceKm ?? ""),
    actualDurationMinutes: String(ride.estimatedDurationMinutes ?? ""),
    paymentMethod: "UPI",
  };

  function updateField(field, value) {
    setCompleteForms((current) => ({
      ...current,
      [ride.id]: {
        ...form,
        [field]: value,
      },
    }));
  }

  if (ride.status === "ONGOING" && onComplete) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <input
          className={[inputClassName, "w-24"].join(" ")}
          placeholder="Km"
          value={form.actualDistanceKm}
          onChange={(event) => updateField("actualDistanceKm", event.target.value)}
        />
        <input
          className={[inputClassName, "w-24"].join(" ")}
          placeholder="Min"
          value={form.actualDurationMinutes}
          onChange={(event) => updateField("actualDurationMinutes", event.target.value)}
        />
        <select
          className={[inputClassName, "w-24"].join(" ")}
          value={form.paymentMethod}
          onChange={(event) => updateField("paymentMethod", event.target.value)}
        >
          <option value="UPI">UPI</option>
          <option value="CARD">CARD</option>
          <option value="CASH">CASH</option>
        </select>
        <ActionButton
          size="sm"
          variant="secondary"
          onClick={() =>
            onComplete(ride.id, {
              actualDistanceKm: Number(form.actualDistanceKm || ride.estimatedDistanceKm || 0),
              actualDurationMinutes: Number(
                form.actualDurationMinutes || ride.estimatedDurationMinutes || 0,
              ),
              paymentMethod: form.paymentMethod,
            })
          }
        >
          Complete ride
        </ActionButton>
      </div>
    );
  }

  const actions = [];

  if (ride.status === "REQUESTED" && onAccept) {
    actions.push(
      <ActionButton key="accept" size="sm" variant="accent" onClick={() => onAccept(ride.id)}>
        Accept ride
      </ActionButton>,
    );
  }

  if (ride.status === "ACCEPTED" && onStart) {
    actions.push(
      <ActionButton key="start" size="sm" variant="secondary" onClick={() => onStart(ride.id)}>
        Start ride
      </ActionButton>,
    );
  }

  if (["REQUESTED", "ACCEPTED"].includes(ride.status) && onCancel) {
    actions.push(
      <ActionButton key="cancel" size="sm" variant="danger" onClick={() => onCancel(ride.id)}>
        Cancel ride
      </ActionButton>,
    );
  }

  if (ride.status === "COMPLETED") {
    actions.push(
      <ActionButton key="payment" size="sm" variant="outline" disabled>
        {ride.paymentId ? "Payment generated" : "Generate payment"}
      </ActionButton>,
    );
  }

  if (!actions.length) {
    return <span className="text-xs font-medium text-zinc-500">No actions</span>;
  }

  return (
    <div className="flex flex-wrap gap-2">{actions}</div>
  );
}
