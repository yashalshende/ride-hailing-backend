import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import ActionButton from "../components/ActionButton";
import AlertBanner from "../components/AlertBanner";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import HeroSection from "../components/HeroSection";
import PaymentList from "../components/lists/PaymentList";
import RideList from "../components/lists/RideList";
import RideForm from "../components/forms/RideForm";
import StatCard from "../components/StatCard";
import { useToast } from "../context/ToastContext";
import { apiRequest } from "../lib/api";
import { formatMoney } from "../lib/format";
import { roleHome, roleSwitchPath } from "../lib/session";

export default function RiderDashboard({ session, setSession }) {
  const navigate = useNavigate();
  const { pushToast } = useToast();
  const [profile, setProfile] = useState(null);
  const [rides, setRides] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!session) {
      return;
    }

    if (session.role !== "ROLE_RIDER") {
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
      const [me, rider, riderRides, riderPayments] = await Promise.all([
        apiRequest("/auth/me", token),
        apiRequest("/riders/me", token),
        apiRequest("/riders/me/rides", token),
        apiRequest("/payments/my", token),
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

  async function cancelRide(rideId) {
    try {
      await apiRequest(`/rides/${rideId}/cancel`, session.accessToken, { method: "PATCH" });
      pushToast({
        title: "Ride cancelled",
        message: `Ride #${rideId} was cancelled successfully.`,
        tone: "success",
      });
      await load();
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

  const activeRide = rides.find((ride) => ["REQUESTED", "ACCEPTED", "ONGOING"].includes(ride.status));
  const totalSpent = payments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <AppShell session={session} setSession={setSession}>
      <HeroSection
        badge="Rider dashboard"
        title="Create trips, track progress, and review payments."
        description="Everything a rider needs is grouped into one clear screen: trip creation, live ride states, and auto-generated payment records."
        primaryAction={<ActionButton variant="primary" onClick={load}>Refresh data</ActionButton>}
        secondaryAction={
          <Link to={roleSwitchPath("ROLE_DRIVER")}>
            <ActionButton variant="ghost">Switch to driver login</ActionButton>
          </Link>
        }
        stats={[
          { label: "Current rider", value: profile?.name || session.name, hint: profile?.email || session.email },
          { label: "Total rides", value: rides.length, hint: "Trips linked to this rider" },
          { label: "Payments", value: formatMoney(totalSpent), hint: "Completed ride total" },
        ]}
      />

      {error ? <AlertBanner message={error} /> : null}

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Rider ID" value={profile?.riderId || "-"} hint="Profile mapped to current session" />
        <StatCard label="Active ride" value={activeRide?.status || "None"} hint={activeRide?.pickupAddress || "Ready to book"} />
        <StatCard label="Payment rows" value={payments.length} hint="Auto-created after ride completion" />
        <StatCard label="Phone" value={profile?.phone || "-"} hint="Stored rider contact" />
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1fr_0.95fr]">
        <RideForm token={session.accessToken} onSuccess={load} />

        <DashboardCard tone="light">
          <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Profile summary</div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">Rider account details</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoTile label="User ID" value={profile?.id || session.userId || "-"} />
            <InfoTile label="Role" value={profile?.role || session.role} />
            <InfoTile label="Name" value={profile?.name || session.name} />
            <InfoTile label="Email" value={profile?.email || session.email} />
            <InfoTile label="Phone" value={profile?.phone || "-"} />
            <InfoTile label="Lifecycle" value="Request → assign → complete" />
          </div>
        </DashboardCard>
      </section>

      <section className="mt-8 space-y-6">
        <RideList
          title="My rides"
          description="Every ride requested by the current rider, including actions for active trips."
          rides={rides}
          loading={loading}
          emptyTitle="No rides yet"
          emptyDescription="Use the form above to create the first ride."
          onCancel={cancelRide}
        />

        <PaymentList
          payments={payments}
          loading={loading}
          title="My payments"
          description="Payments attached to completed rides for this rider."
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
