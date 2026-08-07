import { Link, Navigate } from "react-router-dom";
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
          <div className="eyebrow-label text-[11px] font-semibold text-zinc-300">Driver account</div>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white">
            Go online and manage trips efficiently.
          </h1>
          <p className="mt-4 text-sm leading-7 text-zinc-200">
            Create a driver profile with your vehicle details, operating area, and live coordinates.
          </p>
          <div className="mt-6 space-y-3">
            <ChecklistItem text="Update availability and location" />
            <ChecklistItem text="Accept, start, and complete rides" />
            <ChecklistItem text="Track earnings from completed trips" />
          </div>
          <div className="mt-6 text-sm text-zinc-200">
            Already registered?{" "}
            <Link to="/login" className="font-semibold text-[var(--color-accent)] underline underline-offset-4">
              Sign in
            </Link>
            .
          </div>
        </DashboardCard>

        <DriverForm
          title="Create driver account"
          description="Enter your details and service coverage."
          submitLabel="Create driver account"
          submittingLabel="Creating driver account..."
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
  return <div className="rounded-[22px] border border-white/10 bg-white/4 px-4 py-3 text-sm text-zinc-100">{text}</div>;
}
