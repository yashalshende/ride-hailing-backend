import { Navigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import ActionButton from "../components/ActionButton";
import { roleHome } from "../lib/session";
import AuthForm from "../components/forms/AuthForm";

const loginFields = [
  { name: "email", label: "Email", type: "email", placeholder: "name@example.com" },
  { name: "password", label: "Password", type: "password", placeholder: "Enter password" },
];

export default function LoginPage({ session, setSession }) {
  if (session) {
    return <Navigate to={roleHome(session.role)} replace />;
  }

  return (
    <AppShell session={session} setSession={setSession}>
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <DashboardCard tone="dark" className="fade-up">
          <div className="eyebrow-label text-[11px] font-semibold text-[var(--color-text-secondary)]">Authentication</div>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white">
            Sign in to the RideGo workspace.
          </h1>
          <p className="mt-4 text-sm leading-8 text-[var(--color-text-secondary)]">
            Use one clean login to jump into the correct role view. The UI will route riders,
            drivers, and admin users to their own dashboard automatically.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <HintCard title="Admin demo access" text="Email: admin@ridehailing.com" subtext="Password: Admin@123" />
            <HintCard title="Live API flow" text="JWT session is stored locally" subtext="All calls continue against localhost:8080" />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <ActionButton variant="accent" disabled>
              Premium dark theme
            </ActionButton>
            <ActionButton variant="ghost" disabled>
              Backend unchanged
            </ActionButton>
          </div>
        </DashboardCard>

        <AuthForm
          title="Login"
          description="Enter your credentials to open the correct dashboard."
          fields={loginFields}
          submitLabel="Login"
          endpoint="/auth/login"
          persistSession
          redirectOnSuccess
          setSession={setSession}
          successMessage="Logged in successfully."
        />
      </div>
    </AppShell>
  );
}

function HintCard({ title, text, subtext }) {
  return (
    <div className="rounded-[24px] border border-[var(--color-border-dark)] bg-white/4 p-4">
      <div className="text-sm font-bold text-white">{title}</div>
      <div className="mt-2 text-sm text-[var(--color-text-secondary)]">{text}</div>
      <div className="eyebrow-label mt-1 text-xs text-[var(--color-text-secondary)]">{subtext}</div>
    </div>
  );
}
