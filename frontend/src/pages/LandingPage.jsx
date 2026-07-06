import { Bike, CarFront, CreditCard, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import ActionButton from "../components/ActionButton";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import HeroSection from "../components/HeroSection";
import StatCard from "../components/StatCard";

const surfaces = [
  {
    label: "Riders",
    value: "Profiles",
    hint: "Create accounts, request rides, and track payment history.",
    icon: CarFront,
  },
  {
    label: "Drivers",
    value: "Dispatch",
    hint: "Accept nearby requests, update location, and complete rides.",
    icon: Bike,
  },
  {
    label: "Rides",
    value: "Lifecycle",
    hint: "Move trips from requested to completed with clear status changes.",
    icon: ShieldCheck,
  },
  {
    label: "Payments",
    value: "Revenue",
    hint: "Review final fare, transaction reference, and payout status.",
    icon: CreditCard,
  },
];

export default function LandingPage({ session, setSession }) {
  return (
    <AppShell session={session} setSession={setSession}>
      <HeroSection
        badge="Minimal premium frontend"
        title="Book rides faster, safer, and smarter."
        description="A polished ride-hailing control room built on top of your existing Spring Boot backend, with clean role-based screens for riders, drivers, and admin operations."
        primaryAction={
          <Link to={session ? (session.role === "ROLE_ADMIN" ? "/admin" : session.role === "ROLE_DRIVER" ? "/driver" : "/rider") : "/login"}>
            <ActionButton variant="primary">Open dashboard</ActionButton>
          </Link>
        }
        secondaryAction={
          <Link to="/register/rider">
            <ActionButton variant="ghost">Create rider account</ActionButton>
          </Link>
        }
        stats={[
          { label: "Frontend stack", value: "React", hint: "Vite-powered UI already integrated" },
          { label: "API port", value: "8080", hint: "Frontend and backend served together" },
          { label: "Role views", value: "3", hint: "Rider, driver, and admin dashboards" },
        ]}
      />

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {surfaces.map((surface) => {
          const Icon = surface.icon;
          return (
            <div key={surface.label} className="relative">
              <div className="absolute right-5 top-5 rounded-2xl bg-zinc-900 p-3 text-white">
                <Icon className="h-5 w-5" />
              </div>
              <StatCard label={surface.label} value={surface.value} hint={surface.hint} />
            </div>
          );
        })}
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <DashboardCard tone="light" className="fade-up">
          <div className="eyebrow-label text-[11px] font-semibold text-zinc-500">Why it works</div>
          <h2 className="font-display mt-3 text-[32px] font-extrabold leading-tight tracking-[-0.035em] text-black">
            A cleaner frontend without changing your backend structure.
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-8 text-zinc-600">
            This UI stays aligned with the backend routes that already exist. Riders create rides,
            drivers accept and complete them, and payments appear automatically when the trip closes.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <FeaturePoint
              title="Role-based flow"
              text="Each screen is focused so you can demo functionality clearly to your professor."
            />
            <FeaturePoint
              title="Meaningful motion"
              text="Animations reinforce live dispatch behavior instead of acting like decoration."
            />
            <FeaturePoint
              title="Responsive layout"
              text="Cards, forms, and tables stay usable on desktop and mobile widths."
            />
          </div>
        </DashboardCard>

        <DashboardCard tone="muted" className="fade-up">
          <div className="eyebrow-label text-[11px] font-semibold text-[var(--color-text-secondary)]">Quick start</div>
          <h2 className="font-display mt-3 text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-white">
            Choose your entry point
          </h2>
          <div className="mt-5 space-y-4">
            <AccessTile
              title="Login"
              text="Sign in with admin or any rider/driver account already registered in the database."
              to="/login"
            />
            <AccessTile
              title="Register rider"
              text="Create a rider and start testing ride creation immediately."
              to="/register/rider"
            />
            <AccessTile
              title="Register driver"
              text="Create a driver profile with location and vehicle details for dispatch testing."
              to="/register/driver"
            />
            <AccessTile
              title="Admin login"
              text="Jump straight to the admin sign-in for riders, drivers, rides, and payments."
              to="/login?switchRole=ROLE_ADMIN"
            />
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
      <div className="mt-2 text-sm leading-7 text-zinc-600">{text}</div>
    </div>
  );
}

function AccessTile({ title, text, to }) {
  return (
    <Link
      to={to}
      className="block rounded-[22px] border border-[var(--color-border-dark)] bg-white/4 p-4 transition hover:border-[rgba(46,219,147,0.24)] hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
    >
      <div className="text-base font-bold text-white">{title}</div>
      <div className="mt-2 text-sm leading-7 text-[var(--color-text-secondary)]">{text}</div>
    </Link>
  );
}
