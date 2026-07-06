import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import ActionButton from "../components/ActionButton";
import AlertBanner from "../components/AlertBanner";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import HeroSection from "../components/HeroSection";
import DriverForm from "../components/forms/DriverForm";
import RiderForm from "../components/forms/RiderForm";
import DriverList from "../components/lists/DriverList";
import PaymentList from "../components/lists/PaymentList";
import RiderList from "../components/lists/RiderList";
import RideList from "../components/lists/RideList";
import StatCard from "../components/StatCard";
import { apiRequest } from "../lib/api";
import { formatMoney } from "../lib/format";
import { roleHome, roleSwitchPath } from "../lib/session";

export default function AdminDashboard({ session, setSession }) {
  const navigate = useNavigate();
  const [riders, setRiders] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [rides, setRides] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!session) {
      return;
    }

    if (session.role !== "ROLE_ADMIN") {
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
      const [riderList, driverList, rideList, paymentList] = await Promise.all([
        apiRequest("/riders", token),
        apiRequest("/drivers", token),
        apiRequest("/rides", token),
        apiRequest("/payments", token),
      ]);

      setRiders(riderList);
      setDrivers(driverList);
      setRides(rideList);
      setPayments(paymentList);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AppShell session={session} setSession={setSession}>
      <HeroSection
        badge="Admin dashboard"
        title="Monitor riders, drivers, rides, and payments from one deck."
        description="The admin view gives you complete backend visibility while preserving the current security and endpoint structure already present in the Spring Boot project."
        primaryAction={<ActionButton variant="primary" onClick={load}>Refresh data</ActionButton>}
        secondaryAction={
          <Link to={roleSwitchPath("ROLE_DRIVER")}>
            <ActionButton variant="ghost">Switch to driver login</ActionButton>
          </Link>
        }
        stats={[
          { label: "Riders", value: riders.length, hint: "Registered rider accounts" },
          { label: "Drivers", value: drivers.length, hint: "Active supply side profiles" },
          { label: "Rides", value: rides.length, hint: "Total ride records" },
        ]}
      />

      {error ? <AlertBanner message={error} /> : null}

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Payments total" value={formatMoney(payments.reduce((sum, payment) => sum + payment.amount, 0))} hint="Completed platform revenue" />
        <StatCard label="Pending requests" value={rides.filter((ride) => ride.status === "REQUESTED").length} hint="Rides waiting for drivers" />
        <StatCard label="Ongoing rides" value={rides.filter((ride) => ride.status === "ONGOING").length} hint="Trips currently active" />
        <StatCard label="Completed rides" value={rides.filter((ride) => ride.status === "COMPLETED").length} hint="Trips that already generated payment" />
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-2">
        <RiderForm onSuccess={load} />
        <DriverForm onSuccess={load} />
      </section>

      <section className="mt-6">
        <DashboardCard tone="muted">
          <div className="eyebrow-label text-[11px] font-semibold text-[var(--color-text-secondary)]">Payment behavior</div>
          <h3 className="font-display mt-3 text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-white">Automatic settlement flow</h3>
          <p className="mt-3 max-w-4xl text-sm leading-8 text-[var(--color-text-secondary)]">
            This backend does not expose separate generate-payment or mark-paid endpoints. Instead,
            payment generation and successful settlement happen automatically when a driver completes
            a ride, so the frontend shows those actions as read-only indicators.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ActionButton variant="ghost" disabled>
              Generate payment
            </ActionButton>
            <ActionButton variant="ghost" disabled>
              Mark as paid
            </ActionButton>
          </div>
        </DashboardCard>
      </section>

      <section className="mt-8 space-y-6">
        <RiderList riders={riders} loading={loading} />
        <DriverList drivers={drivers} loading={loading} />
        <RideList
          title="All rides"
          description="Platform-wide ride history with backend-generated statuses and linked payment IDs."
          rides={rides}
          loading={loading}
          emptyTitle="No rides found"
          emptyDescription="Create a rider and submit a ride request to populate this table."
        />
        <PaymentList
          payments={payments}
          loading={loading}
          title="All payments"
          description="All payment rows currently stored in the system."
        />
      </section>
    </AppShell>
  );
}
