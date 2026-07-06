import { useState } from "react";
import { useToast } from "../../context/ToastContext";
import { apiRequest, normalizePayload } from "../../lib/api";
import ActionButton from "../ActionButton";
import DashboardCard from "../DashboardCard";
import FormField from "../FormField";

const defaultRideForm = {
  pickupAddress: "Ramdeobaba University",
  dropAddress: "Sitabuldi",
  pickupLatitude: "21.1467",
  pickupLongitude: "79.0601",
  dropLatitude: "21.1463",
  dropLongitude: "79.0889",
  estimatedDistanceKm: "9.5",
  estimatedDurationMinutes: "22",
};

const inputClassName =
  "h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 text-sm text-black outline-none transition placeholder:text-zinc-400 focus:border-zinc-900";

export default function RideForm({ token, onSuccess }) {
  const { pushToast } = useToast();
  const [form, setForm] = useState(defaultRideForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await apiRequest("/rides", token, {
        method: "POST",
        body: normalizePayload(form),
      });

      pushToast({
        title: "Ride created",
        message: "The ride request was sent to the backend successfully.",
        tone: "success",
      });

      await onSuccess?.();
    } catch (requestError) {
      setError(requestError.message);
      pushToast({
        title: "Ride request failed",
        message: requestError.message,
        tone: "danger",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardCard tone="light">
      <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Ride form</div>
      <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">Create ride</h3>
      <p className="mt-2 text-sm leading-7 text-zinc-600">
        Enter pickup and destination details to create a new trip request.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries({
            pickupAddress: "Pickup address",
            dropAddress: "Drop address",
            pickupLatitude: "Pickup latitude",
            pickupLongitude: "Pickup longitude",
            dropLatitude: "Drop latitude",
            dropLongitude: "Drop longitude",
            estimatedDistanceKm: "Estimated distance (km)",
            estimatedDurationMinutes: "Estimated duration (minutes)",
          }).map(([key, label]) => (
            <FormField key={key} label={label}>
              <input
                className={inputClassName}
                value={form[key]}
                onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
              />
            </FormField>
          ))}
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <ActionButton className="w-full" type="submit" variant="secondary" disabled={loading}>
          {loading ? "Creating ride..." : "Create ride"}
        </ActionButton>
      </form>
    </DashboardCard>
  );
}
