import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { getAllDrivers } from "../api/driverApi";
import { getAllPayments } from "../api/paymentApi";
import { getAllRides } from "../api/rideApi";
import { getAllRiders } from "../api/riderApi";
import ActionButton from "../components/ActionButton";
import AlertBanner from "../components/AlertBanner";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import HeroSection from "../components/HeroSection";
import DriverList from "../components/lists/DriverList";
import PaymentList from "../components/lists/PaymentList";
import RiderList from "../components/lists/RiderList";
import RideList from "../components/lists/RideList";
import StatCard from "../components/StatCard";
import { formatMoney } from "../lib/format";
import { roleHome } from "../lib/session";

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
        getAllRiders(token),
        getAllDrivers(token),
        getAllRides(token),
        getAllPayments(token),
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

  const totalRevenue = payments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <AppShell session={session} setSession={setSession}>
      <HeroSection
        badge="Admin dashboard"
        title="Monitor riders, drivers, rides, and payments."
        description="Use the admin view to review platform activity and the latest operational data."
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
          { label: "Riders", value: riders.length, hint: "Registered accounts" },
          { label: "Drivers", value: drivers.length, hint: "Active roster" },
          { label: "Revenue", value: formatMoney(totalRevenue), hint: "Completed ride payments" },
        ]}
      />

      {error ? <AlertBanner title="Unable to load admin data" message={error} /> : null}

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Requested rides" value={rides.filter((ride) => ride.status === "REQUESTED").length} hint="Awaiting acceptance" />
        <StatCard label="Ongoing rides" value={rides.filter((ride) => ride.status === "ONGOING").length} hint="Currently active" />
        <StatCard label="Completed rides" value={rides.filter((ride) => ride.status === "COMPLETED").length} hint="Finished trips" />
        <StatCard label="Payments" value={payments.length} hint="Recorded transactions" />
      </section>

      <section className="mt-8 grid items-start gap-6 xl:grid-cols-2">
        <DashboardCard tone="light">
          <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">
            Operations overview
          </div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">
            Platform health at a glance
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoTile label="Available drivers" value={drivers.filter((driver) => driver.available).length} />
            <InfoTile label="Busy drivers" value={drivers.filter((driver) => !driver.available).length} />
            <InfoTile label="Successful payments" value={payments.filter((payment) => payment.paymentStatus === "SUCCESS").length} />
            <InfoTile label="Cancelled rides" value={rides.filter((ride) => ride.status === "CANCELLED").length} />
          </div>
        </DashboardCard>

        <DashboardCard tone="light" className="self-start">
          <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">
            Account entry points
          </div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">
            Open public rider and driver registration
          </h3>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Use the main registration flows to add new riders and drivers without exposing extra admin-only forms in the dashboard.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/register/rider">
              <ActionButton variant="secondary">Create rider account</ActionButton>
            </Link>
            <Link to="/register/driver">
              <ActionButton variant="outline">Create driver account</ActionButton>
            </Link>
          </div>
        </DashboardCard>
      </section>

      <section className="mt-8 space-y-6">
        <RiderList riders={riders} loading={loading} />
        <DriverList drivers={drivers} loading={loading} />
        <RideList
          title="All rides"
          description="Platform-wide ride history and current status."
          rides={rides}
          loading={loading}
          emptyTitle="No rides found"
          emptyDescription="Ride records will appear here once trips are created."
        />
        <PaymentList
          payments={payments}
          loading={loading}
          title="All payments"
          description="Platform payment records."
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
