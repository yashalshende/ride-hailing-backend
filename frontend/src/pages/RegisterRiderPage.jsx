import { Navigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import RiderForm from "../components/forms/RiderForm";

export default function RegisterRiderPage({ session, setSession }) {
  if (session?.role === "ROLE_RIDER") {
    return <Navigate to="/rider" replace />;
  }

  return (
    <AppShell session={session} setSession={setSession}>
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <DashboardCard tone="dark" className="fade-up">
          <div className="eyebrow-label text-[11px] font-semibold text-[var(--color-text-secondary)]">Rider onboarding</div>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white">Create a rider account.</h1>
          <p className="mt-4 text-sm leading-8 text-[var(--color-text-secondary)]">
            This flow registers a rider through your existing backend auth API, stores the session,
            and opens the rider dashboard ready for ride creation and payment testing.
          </p>
          <div className="mt-6 space-y-3">
            <ChecklistItem text="Login is automatic after successful registration." />
            <ChecklistItem text="The rider dashboard includes create ride, cancel ride, and payment history." />
            <ChecklistItem text="No backend route changes are required." />
          </div>
        </DashboardCard>

        <RiderForm
          title="Register rider"
          description="Set up a rider profile and go straight into booking."
          submitLabel="Create rider account"
          persistSession
          redirectOnSuccess
          setSession={setSession}
          successMessage="Rider account created and signed in."
        />
      </div>
    </AppShell>
  );
}

function ChecklistItem({ text }) {
  return <div className="rounded-[22px] border border-[var(--color-border-dark)] bg-white/4 px-4 py-3 text-sm text-zinc-100">{text}</div>;
}
