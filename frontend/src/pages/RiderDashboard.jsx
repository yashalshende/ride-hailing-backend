import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { getCurrentUser } from "../api/authApi";
import { getMyPayments } from "../api/paymentApi";
import { getMyRiderProfile, getMyRiderRides } from "../api/riderApi";
import { cancelRide as cancelRideRequest, createRide } from "../api/rideApi";
import ActionButton from "../components/ActionButton";
import AlertBanner from "../components/AlertBanner";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import DriverMatchCard from "../components/DriverMatchCard";
import HeroSection from "../components/HeroSection";
import PaymentSummaryCard from "../components/PaymentSummaryCard";
import PaymentList from "../components/lists/PaymentList";
import RideBookingForm from "../components/RideBookingForm";
import RideList from "../components/lists/RideList";
import RideStatusTracker from "../components/RideStatusTracker";
import RideSummaryCard from "../components/RideSummaryCard";
import StatCard from "../components/StatCard";
import { useToast } from "../context/ToastContext";
import { formatMoney } from "../lib/format";
import { roleHome } from "../lib/session";
import { createRideEstimate, getVehicleOption, VEHICLE_OPTIONS } from "../lib/vehicles";

const ACTIVE_RIDE_STATUSES = ["REQUESTED", "ACCEPTED", "ONGOING"];

const defaultBookingForm = {
  pickupAddress: "",
  dropAddress: "",
  pickupLatitude: "",
  pickupLongitude: "",
  dropLatitude: "",
  dropLongitude: "",
  vehicleType: "",
};

export default function RiderDashboard({ session, setSession }) {
  const navigate = useNavigate();
  const { pushToast } = useToast();
  const [profile, setProfile] = useState(null);
  const [rides, setRides] = useState([]);
  const [payments, setPayments] = useState([]);
  const [bookingForm, setBookingForm] = useState(defaultBookingForm);
  const [bookingErrors, setBookingErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");
  const hasActiveRide = rides.some((ride) => ACTIVE_RIDE_STATUSES.includes(ride.status));

  useEffect(() => {
    if (!session) {
      return;
    }

    if (session.role !== "ROLE_RIDER") {
      navigate(roleHome(session.role), { replace: true });
      return;
    }

    loadDashboard();
  }, [session]);

  useEffect(() => {
    if (!session || session.role !== "ROLE_RIDER" || !hasActiveRide) {
      return;
    }

    const intervalId = window.setInterval(() => {
      loadDashboard();
    }, 15000);

    return () => window.clearInterval(intervalId);
  }, [hasActiveRide, session]);

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const token = session.accessToken;
      const [me, rider, riderRides, riderPayments] = await Promise.all([
        getCurrentUser(token),
        getMyRiderProfile(token),
        getMyRiderRides(token),
        getMyPayments(token),
      ]);

      setProfile({ ...me, riderId: rider.id, phone: rider.phone });
      setRides(riderRides);
      setPayments(riderPayments);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  function updateBookingField(field, value) {
    const nextForm = { ...bookingForm, [field]: value };
    setBookingForm(nextForm);

    if (Object.keys(bookingErrors).length) {
      setBookingErrors(validateRideForm(nextForm));
    }
  }

  async function handleBookingSubmit(event) {
    event.preventDefault();

    const nextErrors = validateRideForm(bookingForm);
    const hasFormErrors = Object.values(nextErrors).some(Boolean);

    setBookingErrors(nextErrors);

    if (hasFormErrors || !estimateReady || activeRide) {
      return;
    }

    setBookingLoading(true);
    setError("");

    try {
      await createRide(session.accessToken, buildRidePayload(bookingForm, estimate));
      pushToast({
        title: "Ride booked",
        message: "Your ride request was sent successfully.",
        tone: "success",
      });
      setBookingForm(defaultBookingForm);
      setBookingErrors({});
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
      pushToast({
        title: "Booking failed",
        message: requestError.message,
        tone: "danger",
      });
    } finally {
      setBookingLoading(false);
    }
  }

  async function handleCancelRide(rideId) {
    try {
      await cancelRideRequest(session.accessToken, rideId);
      pushToast({
        title: "Ride cancelled",
        message: `Ride #${rideId} was cancelled successfully.`,
        tone: "success",
      });
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
      pushToast({
        title: "Cancellation failed",
        message: requestError.message,
        tone: "danger",
      });
    }
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  const activeRide = rides.find((ride) => ACTIVE_RIDE_STATUSES.includes(ride.status)) || null;
  const trackedRide = activeRide || rides[0] || null;
  const trackedPayment = trackedRide
    ? payments.find((payment) => payment.rideId === trackedRide.id) || null
    : null;
  const totalSpent = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const selectedVehicle = getVehicleOption(bookingForm.vehicleType);
  const estimate = createRideEstimate(bookingForm);
  const estimateReady =
    Number.isFinite(estimate.distanceKm) && Number.isFinite(estimate.durationMinutes);
  const currentBookingErrors = validateRideForm(bookingForm);
  const bookingReady =
    !activeRide && estimateReady && Object.values(currentBookingErrors).every((value) => !value);
  const bookingHelperMessage = activeRide
    ? `You already have an active ride (#${activeRide.id}). Finish or cancel it before booking again.`
    : "Choose a vehicle after entering the route details to unlock booking.";

  return (
    <AppShell session={session} setSession={setSession}>
      <HeroSection
        badge="Rider dashboard"
        title="Book, track, and pay for every trip."
        description="Manage your ride request, follow status updates, and review payment history in one place."
        primaryAction={
          <ActionButton variant="primary" onClick={loadDashboard}>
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
            label: "Rider",
            value: profile?.name || session.name,
            hint: profile?.email || session.email,
          },
          {
            label: "Active ride",
            value: activeRide ? `#${activeRide.id}` : "None",
            hint: activeRide?.status || "Ready to book",
          },
          { label: "Total spent", value: formatMoney(totalSpent), hint: "Completed payments" },
        ]}
      />

      {error ? <AlertBanner title="Unable to complete the request" message={error} /> : null}

      {activeRide ? (
        <DashboardCard tone="muted" className="mt-8">
          <div className="eyebrow-label text-[11px] font-semibold text-zinc-300">
            Booking unavailable
          </div>
          <h2 className="font-display mt-3 text-[28px] font-extrabold tracking-[-0.03em] text-white">
            You already have an active ride.
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-200">
            Track or cancel ride #{activeRide.id} before creating a new request.
          </p>
        </DashboardCard>
      ) : null}

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Rider ID" value={profile?.riderId || "-"} hint="Current profile" />
        <StatCard
          label="Ride status"
          value={trackedRide?.status || "Idle"}
          hint={trackedRide?.vehicleType || "No trip in progress"}
        />
        <StatCard label="Payments" value={payments.length} hint="Completed rides" />
        <StatCard label="Phone" value={profile?.phone || "-"} hint="Contact number" />
      </section>

      <section className="mt-8 grid items-start gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <RideBookingForm
          form={bookingForm}
          onFieldChange={updateBookingField}
          onSubmit={handleBookingSubmit}
          selectedVehicle={selectedVehicle}
          vehicleOptions={VEHICLE_OPTIONS}
          estimate={estimate}
          bookingDisabled={!bookingReady}
          submitting={bookingLoading}
          errors={bookingErrors}
          helperMessage={bookingHelperMessage}
        />

        <div className="grid self-start gap-6">
          <RideSummaryCard vehicle={selectedVehicle} estimate={estimate} bookingReady={bookingReady} />
          <RideStatusTracker ride={trackedRide} />
        </div>
      </section>

      <section className="mt-8 grid items-start gap-6 xl:grid-cols-3">
        <DriverMatchCard ride={trackedRide} />
        <PaymentSummaryCard payment={trackedPayment} ride={trackedRide} />
        <DashboardCard tone="light">
          <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">
            Profile
          </div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">
            Rider details
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoTile label="User ID" value={profile?.userId || session.userId || "-"} />
            <InfoTile label="Role" value={profile?.role || session.role} />
            <InfoTile label="Name" value={profile?.name || session.name} />
            <InfoTile label="Email" value={profile?.email || session.email} />
            <InfoTile label="Phone" value={profile?.phone || "-"} />
            <InfoTile label="Trip history" value={`${rides.length} ride(s)`} />
          </div>
        </DashboardCard>
      </section>

      <section className="mt-8 space-y-6">
        <RideList
          title="My rides"
          description="Review current and completed trips."
          rides={rides}
          loading={loading}
          emptyTitle="No rides yet"
          emptyDescription="Your booked trips will appear here."
          onCancel={handleCancelRide}
        />

        <PaymentList
          payments={payments}
          loading={loading}
          title="My payments"
          description="Payments are created automatically after completed rides."
        />
      </section>
    </AppShell>
  );
}

function buildRidePayload(form, estimate) {
  return {
    pickupAddress: form.pickupAddress.trim(),
    dropAddress: form.dropAddress.trim(),
    pickupLatitude: Number(form.pickupLatitude),
    pickupLongitude: Number(form.pickupLongitude),
    dropLatitude: Number(form.dropLatitude),
    dropLongitude: Number(form.dropLongitude),
    vehicleType: form.vehicleType,
    estimatedDistanceKm: estimate.distanceKm,
    estimatedDurationMinutes: estimate.durationMinutes,
  };
}

function validateRideForm(form) {
  return {
    pickupAddress: form.pickupAddress.trim() ? "" : "Pickup address is required.",
    dropAddress: form.dropAddress.trim() ? "" : "Destination address is required.",
    pickupLatitude: validateCoordinate(form.pickupLatitude, -90, 90, "Pickup latitude"),
    pickupLongitude: validateCoordinate(form.pickupLongitude, -180, 180, "Pickup longitude"),
    dropLatitude: validateCoordinate(form.dropLatitude, -90, 90, "Destination latitude"),
    dropLongitude: validateCoordinate(form.dropLongitude, -180, 180, "Destination longitude"),
    vehicleType: form.vehicleType ? "" : "Select a vehicle type.",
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
      <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-zinc-500">
        {label}
      </div>
      <div className="mt-2 text-sm font-semibold text-black">{value}</div>
    </div>
  );
}
