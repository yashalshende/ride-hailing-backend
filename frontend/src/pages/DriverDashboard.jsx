import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { getCurrentUser } from "../api/authApi";
import {
  getMyDriverProfile,
  getMyDriverRides,
  getNearbyRideRequests,
  updateDriverAvailability,
  updateDriverLocation,
} from "../api/driverApi";
import { getMyPayments } from "../api/paymentApi";
import { acceptRide, completeRide, startRide } from "../api/rideApi";
import ActionButton from "../components/ActionButton";
import AlertBanner from "../components/AlertBanner";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import FormField from "../components/FormField";
import HeroSection from "../components/HeroSection";
import PaymentList from "../components/lists/PaymentList";
import RideList from "../components/lists/RideList";
import StatCard from "../components/StatCard";
import { Input } from "../components/ui/input";
import { useToast } from "../context/ToastContext";
import { formatMoney } from "../lib/format";
import { roleHome } from "../lib/session";

export default function DriverDashboard({ session, setSession }) {
  const navigate = useNavigate();
  const { pushToast } = useToast();
  const [profile, setProfile] = useState(null);
  const [rides, setRides] = useState([]);
  const [nearby, setNearby] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [locationForm, setLocationForm] = useState({ latitude: "", longitude: "" });
  const [locationErrors, setLocationErrors] = useState({});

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
        getCurrentUser(token),
        getMyDriverProfile(token),
        getMyDriverRides(token),
        getNearbyRideRequests(token),
        getMyPayments(token),
      ]);

      setProfile({ ...me, ...driver });
      setRides(driverRides);
      setNearby(nearbyRides);
      setPayments(driverPayments);
      setLocationForm({
        latitude: String(driver.currentLatitude ?? ""),
        longitude: String(driver.currentLongitude ?? ""),
      });
      setLocationErrors({});
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  async function runAction(action, successTitle, successMessage) {
    setActionLoading(true);

    try {
      await action();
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
    } finally {
      setActionLoading(false);
    }
  }

  async function handleLocationSubmit() {
    const nextErrors = validateLocationForm(locationForm);
    setLocationErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    await runAction(
      () =>
        updateDriverLocation(session.accessToken, {
          latitude: Number(locationForm.latitude),
          longitude: Number(locationForm.longitude),
        }),
      "Location updated",
      "Driver coordinates were updated successfully.",
    );
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  const totalEarned = payments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <AppShell session={session} setSession={setSession}>
      <HeroSection
        badge="Driver dashboard"
        title="Manage ride requests and live driver status."
        description="Stay available, update your location, accept nearby requests, and complete trips."
        primaryAction={
          <ActionButton variant="primary" onClick={load}>
            Refresh data
          </ActionButton>
        }
        secondaryAction={
          <Link to="/login">
            <ActionButton variant="ghost">Switch account</ActionButton>
          </Link>
        }
        stats={[
          {
            label: "Driver",
            value: profile?.name || session.name,
            hint: profile?.vehicleNo || "Vehicle pending",
          },
          { label: "Nearby requests", value: nearby.length, hint: "Within your radius" },
          { label: "Total earnings", value: formatMoney(totalEarned), hint: "Completed rides" },
        ]}
      />

      {error ? <AlertBanner title="Unable to complete the request" message={error} /> : null}

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Availability" value={profile?.available ? "Available" : "Busy"} hint="Current status" />
        <StatCard label="Vehicle" value={profile?.vehicleNo || "-"} hint="Registered vehicle" />
        <StatCard
          label="Service radius"
          value={profile?.serviceRadiusKm ? `${profile.serviceRadiusKm} km` : "-"}
          hint="Nearby matching range"
        />
        <StatCard label="Payments" value={payments.length} hint="Completed rides" />
      </section>

      <section className="mt-8 grid items-start gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <DashboardCard tone="light">
          <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Controls</div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">Location and status</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <FormField label="Latitude" error={locationErrors.latitude}>
              <Input
                value={locationForm.latitude}
                inputMode="decimal"
                aria-invalid={Boolean(locationErrors.latitude)}
                onChange={(event) =>
                  setLocationForm((current) => ({ ...current, latitude: event.target.value }))
                }
              />
            </FormField>
            <FormField label="Longitude" error={locationErrors.longitude}>
              <Input
                value={locationForm.longitude}
                inputMode="decimal"
                aria-invalid={Boolean(locationErrors.longitude)}
                onChange={(event) =>
                  setLocationForm((current) => ({ ...current, longitude: event.target.value }))
                }
              />
            </FormField>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <ActionButton variant="secondary" onClick={handleLocationSubmit} disabled={actionLoading}>
              Update location
            </ActionButton>
            <ActionButton
              variant="outline"
              onClick={() =>
                runAction(
                  () =>
                    updateDriverAvailability(session.accessToken, {
                      available: !profile?.available,
                    }),
                  "Availability updated",
                  `Driver is now marked as ${profile?.available ? "unavailable" : "available"}.`,
                )
              }
              disabled={actionLoading}
            >
              Set {profile?.available ? "unavailable" : "available"}
            </ActionButton>
          </div>
        </DashboardCard>

        <DashboardCard tone="light" className="self-start">
          <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Profile</div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">Driver details</h3>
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
          title="Nearby ride requests"
          description="Requests currently within your operating radius."
          rides={nearby}
          loading={loading}
          emptyTitle="No nearby requests"
          emptyDescription="New rider requests in your service radius will appear here."
          onAccept={(rideId) =>
            runAction(
              () => acceptRide(session.accessToken, rideId),
              "Ride accepted",
              `Ride #${rideId} is now assigned.`,
            )
          }
        />

        <RideList
          title="My rides"
          description="Assigned, ongoing, and completed trips."
          rides={rides}
          loading={loading}
          emptyTitle="No driver rides yet"
          emptyDescription="Accepted rides will appear here."
          onStart={(rideId) =>
            runAction(
              () => startRide(session.accessToken, rideId),
              "Ride started",
              `Ride #${rideId} is now ongoing.`,
            )
          }
          onComplete={(rideId, payload) =>
            runAction(
              () => completeRide(session.accessToken, rideId, payload),
              "Ride completed",
              `Ride #${rideId} was completed and payment was generated.`,
            )
          }
        />

        <PaymentList
          payments={payments}
          loading={loading}
          title="Driver payments"
          description="Payments created for completed rides."
        />
      </section>
    </AppShell>
  );
}

function validateLocationForm(form) {
  return {
    latitude: validateCoordinate(form.latitude, -90, 90, "Latitude"),
    longitude: validateCoordinate(form.longitude, -180, 180, "Longitude"),
  };
}

function validateCoordinate(value, min, max, label) {
  if (!String(value ?? "").trim()) {
    return `${label} is required.`;
  }

  const numericValue = Number(value);

  if (!Number.isFinite(numericValue) || numericValue < min || numericValue > max) {
    return `${label} must be between ${min} and ${max}.`;
  }

  return "";
}

function InfoTile({ label, value }) {
  return (
    <div className="rounded-[22px] border border-zinc-200 bg-zinc-50 p-4">
      <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-zinc-500">{label}</div>
      <div className="mt-2 text-sm font-semibold text-black">{value}</div>
    </div>
  );
}
