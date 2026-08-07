import ActionButton from "./ActionButton";
import DashboardCard from "./DashboardCard";
import FormField from "./FormField";
import VehicleCard from "./VehicleCard";
import { Input } from "./ui/input";

export default function RideBookingForm({
  form,
  onFieldChange,
  onSubmit,
  selectedVehicle,
  vehicleOptions,
  estimate,
  bookingDisabled,
  submitting,
  errors = {},
  helperMessage = "",
}) {
  return (
    <DashboardCard tone="dark">
      <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-300">
        Book a ride
      </div>
      <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-white">Route details</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-200">
        Enter the pickup, destination, and route coordinates to send a ride request.
      </p>

      <form className="mt-6 space-y-5" onSubmit={onSubmit} noValidate>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            label="Pickup address"
            tone="dark"
            error={errors.pickupAddress}
          >
            <Input
              placeholder="Enter pickup address"
              value={form.pickupAddress}
              aria-invalid={Boolean(errors.pickupAddress)}
              onChange={(event) => onFieldChange("pickupAddress", event.target.value)}
            />
          </FormField>
          <FormField
            label="Destination address"
            tone="dark"
            error={errors.dropAddress}
          >
            <Input
              placeholder="Enter destination address"
              value={form.dropAddress}
              aria-invalid={Boolean(errors.dropAddress)}
              onChange={(event) => onFieldChange("dropAddress", event.target.value)}
            />
          </FormField>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <CoordinatePanel
            title="Pickup coordinates"
            latitudeValue={form.pickupLatitude}
            longitudeValue={form.pickupLongitude}
            latitudeError={errors.pickupLatitude}
            longitudeError={errors.pickupLongitude}
            onLatitudeChange={(value) => onFieldChange("pickupLatitude", value)}
            onLongitudeChange={(value) => onFieldChange("pickupLongitude", value)}
          />
          <CoordinatePanel
            title="Destination coordinates"
            latitudeValue={form.dropLatitude}
            longitudeValue={form.dropLongitude}
            latitudeError={errors.dropLatitude}
            longitudeError={errors.dropLongitude}
            onLatitudeChange={(value) => onFieldChange("dropLatitude", value)}
            onLongitudeChange={(value) => onFieldChange("dropLongitude", value)}
          />
        </div>

        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-zinc-300">
            Vehicle options
          </div>
          <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
            {vehicleOptions.map((vehicle) => (
              <VehicleCard
                key={vehicle.type}
                type={vehicle.type}
                name={vehicle.name}
                image={vehicle.image}
                description={vehicle.description}
                capacity={vehicle.capacity}
                eta={`${vehicle.etaMinutes} min`}
                price={
                  estimate.vehicleType === vehicle.type
                    ? estimate.priceLabel
                    : vehicle.startingPrice
                }
                recommended={vehicle.recommended}
                selected={selectedVehicle?.type === vehicle.type}
                onSelect={() => onFieldChange("vehicleType", vehicle.type)}
              />
            ))}
          </div>
          {errors.vehicleType ? (
            <div className="mt-2 text-xs font-medium text-red-300">{errors.vehicleType}</div>
          ) : null}
        </div>

        <div className="rounded-[24px] border border-[rgba(151,194,77,0.2)] bg-[rgba(151,194,77,0.08)] px-4 py-4 text-sm text-zinc-100">
          <div className="font-semibold text-white">Estimated trip</div>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-zinc-200">
            <span>Distance: {estimate.distanceLabel}</span>
            <span>Duration: {estimate.durationLabel}</span>
            <span>Fare: {estimate.priceLabel}</span>
          </div>
          {helperMessage ? <div className="mt-3 text-xs text-zinc-200">{helperMessage}</div> : null}
        </div>

        <ActionButton className="w-full" type="submit" variant="primary" disabled={bookingDisabled || submitting}>
          {submitting ? "Booking ride..." : "Confirm booking"}
        </ActionButton>
      </form>
    </DashboardCard>
  );
}

function CoordinatePanel({
  title,
  latitudeValue,
  longitudeValue,
  latitudeError,
  longitudeError,
  onLatitudeChange,
  onLongitudeChange,
}) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/4 p-4">
      <div className="text-xs font-bold uppercase tracking-[0.22em] text-zinc-200">{title}</div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <FormField label="Latitude" tone="dark" error={latitudeError}>
          <Input
            inputMode="decimal"
            placeholder="Enter latitude"
            value={latitudeValue}
            aria-invalid={Boolean(latitudeError)}
            onChange={(event) => onLatitudeChange(event.target.value)}
          />
        </FormField>
        <FormField label="Longitude" tone="dark" error={longitudeError}>
          <Input
            inputMode="decimal"
            placeholder="Enter longitude"
            value={longitudeValue}
            aria-invalid={Boolean(longitudeError)}
            onChange={(event) => onLongitudeChange(event.target.value)}
          />
        </FormField>
      </div>
    </div>
  );
}
