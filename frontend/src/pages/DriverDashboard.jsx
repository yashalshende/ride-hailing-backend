import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import ActionButton from "../components/ActionButton";
import AlertBanner from "../components/AlertBanner";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import FormField from "../components/FormField";
import HeroSection from "../components/HeroSection";
import PaymentList from "../components/lists/PaymentList";
import RideList from "../components/lists/RideList";
import StatCard from "../components/StatCard";
import { useToast } from "../context/ToastContext";
import { apiRequest } from "../lib/api";
import { formatMoney } from "../lib/format";
import { roleHome, roleSwitchPath } from "../lib/session";

const inputClassName =
  "h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 text-sm text-black outline-none transition placeholder:text-zinc-400 focus:border-zinc-900";

export default function DriverDashboard({ session, setSession }) {
  const navigate = useNavigate();
  const { pushToast } = useToast();
  const [profile, setProfile] = useState(null);
  const [rides, setRides] = useState([]);
  const [nearby, setNearby] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [locationForm, setLocationForm] = useState({ latitude: "21.1501", longitude: "79.0855" });

  useEffect(() => {
    if (!session) {
      return;
    }

    if (session.role !== "ROLE_DRIVER") {
      navigate(roleHome(session.role), { replace: true });
      return;
    }

    load();
  }, [session]);

  async function load() {
    setLoading(true);
    setError("");

    try {
      const token = session.accessToken;
      const [me, driver, driverRides, nearbyRides, driverPayments] = await Promise.all([
        apiRequest("/auth/me", token),
        apiRequest("/drivers/me", token),
        apiRequest("/drivers/me/rides", token),
        apiRequest("/drivers/me/nearby-requests", token),
        apiRequest("/payments/my", token),
      ]);

      setProfile({ ...me, ...driver });
      setRides(driverRides);
      setNearby(nearbyRides);
      setPayments(driverPayments);
      setLocationForm({
        latitude: String(driver.currentLatitude ?? "21.1501"),
        longitude: String(driver.currentLongitude ?? "79.0855"),
      });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  async function patch(path, body, successTitle, successMessage) {
    try {
      await apiRequest(path, session.accessToken, {
        method: "PATCH",
        body,
      });
      pushToast({
        title: successTitle,
        message: successMessage,
        tone: "success",
      });
      await load();
    } catch (requestError) {
      setError(requestError.message);
      pushToast({
        title: "Driver action failed",
        message: requestError.message,
        tone: "danger",
      });
    }
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  const totalEarned = payments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <AppShell session={session} setSession={setSession}>
      <HeroSection
        badge="Driver dashboard"
        title="Accept nearby demand and close rides with clean controls."
        description="The driver console keeps location, availability, ride actions, and payment outcomes in one focused view."
        primaryAction={<ActionButton variant="primary" onClick={load}>Refresh data</ActionButton>}
        secondaryAction={
          <Link to={roleSwitchPath("ROLE_ADMIN")}>
            <ActionButton variant="ghost">Switch to admin login</ActionButton>
          </Link>
        }
        stats={[
          { label: "Current driver", value: profile?.name || session.name, hint: profile?.vehicleNo || "Vehicle pending" },
          { label: "Nearby requests", value: nearby.length, hint: "Inside service radius" },
          { label: "Earnings", value: formatMoney(totalEarned), hint: "Completed ride total" },
        ]}
      />

      {error ? <AlertBanner message={error} /> : null}

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Availability" value={profile?.available ? "Available" : "Busy"} hint="Driver service toggle" />
        <StatCard label="Vehicle" value={profile?.vehicleNo || "-"} hint="Registered vehicle number" />
        <StatCard label="Radius" value={profile?.serviceRadiusKm ? `${profile.serviceRadiusKm} km` : "-"} hint="Nearby request matching" />
        <StatCard label="Payments" value={payments.length} hint="Auto-created after completion" />
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <DashboardCard tone="light">
          <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Driver controls</div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">Update position and status</h3>
          <p className="mt-2 text-sm leading-7 text-zinc-600">
            These controls call the existing location and availability endpoints without changing backend behavior.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <FormField label="Latitude">
              <input
                className={inputClassName}
                value={locationForm.latitude}
                onChange={(event) =>
                  setLocationForm((current) => ({ ...current, latitude: event.target.value }))
                }
              />
            </FormField>
            <FormField label="Longitude">
              <input
                className={inputClassName}
                value={locationForm.longitude}
                onChange={(event) =>
                  setLocationForm((current) => ({ ...current, longitude: event.target.value }))
                }
              />
            </FormField>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <ActionButton
              variant="secondary"
              onClick={() =>
                patch(
                  "/drivers/me/location",
                  {
                    latitude: Number(locationForm.latitude),
                    longitude: Number(locationForm.longitude),
                  },
                  "Location updated",
                  "Driver coordinates were updated successfully.",
                )
              }
            >
              Update location
            </ActionButton>
            <ActionButton
              variant="outline"
              onClick={() =>
                patch(
                  "/drivers/me/availability",
                  { available: !profile?.available },
                  "Availability updated",
                  `Driver is now marked as ${profile?.available ? "unavailable" : "available"}.`,
                )
              }
            >
              Set {profile?.available ? "Unavailable" : "Available"}
            </ActionButton>
          </div>
        </DashboardCard>

        <DashboardCard tone="light">
          <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Driver profile</div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">Operational details</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <InfoTile label="Driver ID" value={profile?.id || "-"} />
            <InfoTile label="Email" value={profile?.email || session.email} />
            <InfoTile label="Phone" value={profile?.phone || "-"} />
            <InfoTile label="License" value={profile?.licenseNo || "-"} />
            <InfoTile label="Latitude" value={profile?.currentLatitude ?? "-"} />
            <InfoTile label="Longitude" value={profile?.currentLongitude ?? "-"} />
          </div>
        </DashboardCard>
      </section>

      <section className="mt-8 space-y-6">
        <RideList
          title="Nearby requested rides"
          description="These requests fall within the current driver's service radius."
          rides={nearby}
          loading={loading}
          emptyTitle="No nearby requests"
          emptyDescription="Try refreshing after a rider creates a new ride."
          onAccept={(rideId) =>
            patch(`/rides/${rideId}/accept`, undefined, "Ride accepted", `Ride #${rideId} is now assigned.`)
          }
        />

        <RideList
          title="My rides"
          description="Accepted and completed rides handled by the signed-in driver."
          rides={rides}
          loading={loading}
          emptyTitle="No driver rides yet"
          emptyDescription="Accept a nearby request to begin the ride lifecycle."
          onStart={(rideId) =>
            patch(`/rides/${rideId}/start`, undefined, "Ride started", `Ride #${rideId} is now ongoing.`)
          }
          onComplete={(rideId, payload) =>
            patch(`/rides/${rideId}/complete`, payload, "Ride completed", `Ride #${rideId} was completed and payment was generated.`)
          }
        />

        <PaymentList
          payments={payments}
          loading={loading}
          title="Driver payments"
          description="Payments created automatically after the driver's rides are completed."
        />
      </section>
    </AppShell>
  );
}

function InfoTile({ label, value }) {
  return (
    <div className="rounded-[22px] border border-zinc-200 bg-zinc-50 p-4">
      <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-zinc-500">{label}</div>
      <div className="mt-2 text-sm font-semibold text-black">{value}</div>
    </div>
  );
}
