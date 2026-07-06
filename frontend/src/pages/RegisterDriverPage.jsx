import { Navigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import DriverForm from "../components/forms/DriverForm";

export default function RegisterDriverPage({ session, setSession }) {
  if (session?.role === "ROLE_DRIVER") {
    return <Navigate to="/driver" replace />;
  }

  return (
    <AppShell session={session} setSession={setSession}>
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <DashboardCard tone="dark" className="fade-up">
          <div className="eyebrow-label text-[11px] font-semibold text-[var(--color-text-secondary)]">Driver onboarding</div>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white">Create a driver account.</h1>
          <p className="mt-4 text-sm leading-8 text-[var(--color-text-secondary)]">
            Register a driver with vehicle details, location coordinates, and service radius so the
            driver dashboard can accept nearby rides immediately.
          </p>
          <div className="mt-6 space-y-3">
            <ChecklistItem text="Service radius and coordinates already start with demo-ready defaults." />
            <ChecklistItem text="Driver dashboard includes accept, start, complete, and availability controls." />
            <ChecklistItem text="Payment records appear after ride completion." />
          </div>
        </DashboardCard>

        <DriverForm
          title="Register driver"
          description="Create a driver profile and open the dispatch console."
          submitLabel="Create driver account"
          persistSession
          redirectOnSuccess
          setSession={setSession}
          successMessage="Driver account created and signed in."
        />
      </div>
    </AppShell>
  );
}

function ChecklistItem({ text }) {
  return <div className="rounded-[22px] border border-[var(--color-border-dark)] bg-white/4 px-4 py-3 text-sm text-zinc-100">{text}</div>;
}
