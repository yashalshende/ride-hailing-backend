import { Link, Navigate } from "react-router-dom";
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
          <div className="eyebrow-label text-[11px] font-semibold text-zinc-300">Rider account</div>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white">
            Get ready to book your next ride.
          </h1>
          <p className="mt-4 text-sm leading-7 text-zinc-200">
            Create your rider profile, sign in automatically, and manage trip status and payments from one place.
          </p>
          <div className="mt-6 space-y-3">
            <ChecklistItem text="Book and cancel eligible rides" />
            <ChecklistItem text="Track live trip status" />
            <ChecklistItem text="Review completed payments" />
          </div>
          <div className="mt-6 text-sm text-zinc-200">
            Already registered?{" "}
            <Link to="/login" className="font-semibold text-[var(--color-accent)] underline underline-offset-4">
              Sign in
            </Link>
            .
          </div>
        </DashboardCard>

        <RiderForm
          title="Create rider account"
          description="Enter your details to start booking."
          submitLabel="Create rider account"
          submittingLabel="Creating rider account..."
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
  return <div className="rounded-[22px] border border-white/10 bg-white/4 px-4 py-3 text-sm text-zinc-100">{text}</div>;
}
