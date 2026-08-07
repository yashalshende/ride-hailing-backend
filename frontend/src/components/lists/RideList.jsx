import { useState } from "react";
import { formatDate, formatMoney, titleize } from "../../lib/format";
import ActionButton from "../ActionButton";
import DataTable from "../DataTable";
import StatusBadge from "../StatusBadge";
import { Input } from "../ui/input";
import { Select } from "../ui/select";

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
  const hasActionColumn = Boolean(onAccept || onStart || onComplete || onCancel);

  const columns = [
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
          <div className="text-xs text-zinc-500">To {ride.dropAddress}</div>
          <div className="text-xs text-zinc-400">
            {ride.estimatedDistanceKm} km • {ride.estimatedDurationMinutes} min
          </div>
        </div>
      ),
    },
    {
      header: "Vehicle",
      render: (ride) => (
        <div className="space-y-1">
          <div className="text-sm font-medium text-black">{titleize(ride.vehicleType)}</div>
          <div className="text-xs text-zinc-500">
            {ride.driverVehicleType
              ? `Assigned ${titleize(ride.driverVehicleType)}`
              : "Awaiting assignment"}
          </div>
        </div>
      ),
    },
    {
      header: "People",
      render: (ride) => (
        <div className="space-y-1">
          <div className="text-sm font-medium text-black">{ride.riderName || "Rider pending"}</div>
          <div className="text-xs text-zinc-500">
            {ride.driverName
              ? `${ride.driverName} • ${ride.driverVehicleNo || "vehicle pending"}`
              : "Driver not assigned"}
          </div>
        </div>
      ),
    },
    {
      header: "Fare",
      render: (ride) => formatMoney(ride.finalFare),
    },
  ];

  if (hasActionColumn) {
    columns.push({
      header: "Actions",
      render: (ride) =>
        renderRideActions({
          ride,
          onAccept,
          onStart,
          onComplete,
          onCancel,
          completeForms,
          setCompleteForms,
        }),
    });
  }

  return (
    <DataTable
      title={title}
      description={description}
      rows={rides}
      loading={loading}
      emptyTitle={emptyTitle}
      emptyDescription={emptyDescription}
      columns={columns}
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
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <Input
          className="h-9 w-24 rounded-lg px-3"
          inputMode="decimal"
          placeholder="Km"
          value={form.actualDistanceKm}
          onChange={(event) => updateField("actualDistanceKm", event.target.value)}
        />
        <Input
          className="h-9 w-24 rounded-lg px-3"
          inputMode="numeric"
          placeholder="Min"
          value={form.actualDurationMinutes}
          onChange={(event) => updateField("actualDurationMinutes", event.target.value)}
        />
        <Select
          className="h-9 w-28 rounded-lg px-3"
          value={form.paymentMethod}
          onChange={(event) => updateField("paymentMethod", event.target.value)}
        >
          <option value="UPI">UPI</option>
          <option value="CARD">Card</option>
          <option value="CASH">Cash</option>
        </Select>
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
          Complete
        </ActionButton>
      </div>
    );
  }

  const actions = [];

  if (ride.status === "REQUESTED" && onAccept) {
    actions.push(
      <ActionButton key="accept" size="sm" variant="accent" onClick={() => onAccept(ride.id)}>
        Accept
      </ActionButton>,
    );
  }

  if (ride.status === "ACCEPTED" && onStart) {
    actions.push(
      <ActionButton key="start" size="sm" variant="secondary" onClick={() => onStart(ride.id)}>
        Start
      </ActionButton>,
    );
  }

  if (["REQUESTED", "ACCEPTED"].includes(ride.status) && onCancel) {
    actions.push(
      <ActionButton key="cancel" size="sm" variant="danger" onClick={() => onCancel(ride.id)}>
        Cancel
      </ActionButton>,
    );
  }

  if (!actions.length) {
    return <span className="text-xs font-medium text-zinc-500">Closed</span>;
  }

  return <div className="flex flex-wrap gap-2">{actions}</div>;
}
