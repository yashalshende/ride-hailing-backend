import { CarFront, CreditCard, ShieldCheck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import ActionButton from "../components/ActionButton";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import HeroSection from "../components/HeroSection";
import StatCard from "../components/StatCard";

const surfaces = [
  {
    label: "Rider flow",
    value: "Book rides",
    hint: "Create, track, and pay for trips.",
    icon: CarFront,
  },
  {
    label: "Driver flow",
    value: "Manage trips",
    hint: "Accept nearby requests and complete rides.",
    icon: UsersRound,
  },
  {
    label: "Operations",
    value: "Monitor platform",
    hint: "Review riders, drivers, rides, and payments.",
    icon: ShieldCheck,
  },
  {
    label: "Payments",
    value: "Auto-created",
    hint: "Settlement records are generated on completion.",
    icon: CreditCard,
  },
];

export default function LandingPage({ session, setSession }) {
  const dashboardPath = session
    ? session.role === "ROLE_ADMIN"
      ? "/admin"
      : session.role === "ROLE_DRIVER"
        ? "/driver"
        : "/rider"
    : "/login";

  return (
    <AppShell session={session} setSession={setSession}>
      <HeroSection
        badge="Production-ready ride booking"
        title="Clean rider, driver, and admin workflows in one platform."
        description="RIDEGO connects booking, dispatch, trip tracking, and payments through a seamless backend API."
        primaryAction={
          <Link to={dashboardPath}>
            <ActionButton variant="primary">
              {session ? "Open dashboard" : "Sign in"}
            </ActionButton>
          </Link>
        }
        secondaryAction={
          <Link to="/register/rider">
            <ActionButton variant="ghost">Create rider account</ActionButton>
          </Link>
        }
        stats={[
          { label: "Roles", value: "3", hint: "Rider, driver, admin" },
          { label: "Ride lifecycle", value: "Tracked", hint: "Request to completion" },
          { label: "Payments", value: "Automatic", hint: "Created after completed rides" },
        ]}
      />

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {surfaces.map((surface, idx) => {
          const Icon = surface.icon;
          const staggerClass = `stagger-${idx + 1}`;

          return (
            <div key={surface.label} className={`relative fade-up ${staggerClass}`}>
              <div className="absolute right-5 top-5 rounded-2xl bg-zinc-950 p-3 text-white">
                <Icon className="h-5 w-5" />
              </div>
              <StatCard label={surface.label} value={surface.value} hint={surface.hint} />
            </div>
          );
        })}
      </section>

      <section className="mt-8 grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <DashboardCard tone="light" className="fade-up">
          <div className="eyebrow-label text-[11px] font-semibold text-zinc-500">Why RIDEGO works</div>
          <h2 className="font-display mt-3 text-[32px] font-extrabold leading-tight tracking-[-0.035em] text-black">
            Built for the full ride lifecycle.
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-600">
            RIDEGO stays minimal and focused while preserving the complete platform flow for authentication, booking, dispatch, ride status, and payments.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <FeaturePoint title="Book quickly" text="Enter route details, choose a vehicle, and submit the trip." />
            <FeaturePoint title="Dispatch clearly" text="Drivers update location, accept requests, and complete rides." />
            <FeaturePoint title="Track performance" text="Admins can review platform activity from a single view." />
          </div>
        </DashboardCard>

        <DashboardCard tone="muted" className="fade-up self-start">
          <div className="eyebrow-label text-[11px] font-semibold text-zinc-300">Get started</div>
          <h2 className="font-display mt-3 text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-white">
            Choose your entry point.
          </h2>
          <div className="mt-5 space-y-4">
            <AccessTile title="Sign in" text="Open the dashboard for your account." to="/login" />
            <AccessTile title="Rider registration" text="Create a rider profile and book trips." to="/register/rider" />
            <AccessTile title="Driver registration" text="Create a driver profile and go online." to="/register/driver" />
          </div>
        </DashboardCard>
      </section>
    </AppShell>
  );
}

function FeaturePoint({ title, text }) {
  return (
    <div className="rounded-[22px] border border-zinc-200 bg-zinc-50 p-4">
      <div className="text-sm font-bold text-black">{title}</div>
      <div className="mt-2 text-sm leading-6 text-zinc-600">{text}</div>
    </div>
  );
}

function AccessTile({ title, text, to }) {
  return (
    <Link
      to={to}
      className="block rounded-[22px] border border-white/10 bg-white/4 p-4 transition hover:border-[rgba(151,194,77,0.24)] hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
    >
      <div className="text-base font-bold text-white">{title}</div>
      <div className="mt-2 text-sm leading-6 text-zinc-200">{text}</div>
    </Link>
  );
}
