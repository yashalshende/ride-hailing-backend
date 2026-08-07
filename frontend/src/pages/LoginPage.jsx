import { Link, Navigate, useLocation } from "react-router-dom";
import { login } from "../api/authApi";
import AppShell from "../components/AppShell";
import DashboardCard from "../components/DashboardCard";
import AuthForm from "../components/forms/AuthForm";
import { roleEntryPath, roleHome, roleLabel } from "../lib/session";

const loginFields = [
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "name@example.com",
    autoComplete: "email",
    validate: (value) => {
      if (!value?.trim()) {
        return "Email is required.";
      }

      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        ? ""
        : "Enter a valid email address.";
    },
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    autoComplete: "current-password",
    validate: (value) => (value?.trim() ? "" : "Password is required."),
  },
];

export default function LoginPage({ session, setSession }) {
  const location = useLocation();
  const switchRole = new URLSearchParams(location.search).get("switchRole");
  const switchingToDifferentRole = Boolean(switchRole && session && session.role !== switchRole);

  if (session && !switchingToDifferentRole) {
    return <Navigate to={roleHome(session.role)} replace />;
  }

  const switchLabel = switchRole ? roleLabel(switchRole) : null;
  const registerPath = switchRole ? roleEntryPath(switchRole) : "/register/rider";

  return (
    <AppShell session={session} setSession={setSession}>
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <DashboardCard tone="dark" className="fade-up">
          <div className="eyebrow-label text-[11px] font-semibold text-zinc-300">Sign in</div>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.04em] text-white">
            Access your ride dashboard.
          </h1>
          <p className="mt-4 text-sm leading-7 text-zinc-200">
            Use the account tied to your rider, driver, or admin role.
          </p>

          {switchRole ? (
            <div className="mt-5 rounded-[22px] border border-[rgba(151,194,77,0.24)] bg-[rgba(151,194,77,0.08)] px-4 py-4 text-sm text-zinc-100">
              Sign in with a {switchLabel?.toLowerCase()} account.
              {switchRole === "ROLE_ADMIN" ? (
                <span className="block pt-2 text-zinc-200">
                  Administrator accounts are managed on the backend.
                </span>
              ) : (
                <span className="block pt-2 text-zinc-200">
                  Need access first?{" "}
                  <Link
                    to={registerPath}
                    className="font-semibold text-[var(--color-accent)] underline underline-offset-4"
                  >
                    Create a {switchLabel?.toLowerCase()} account
                  </Link>
                  .
                </span>
              )}
            </div>
          ) : null}

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <HintCard
              title="Role-based access"
              text="Each account lands on the correct dashboard after sign-in."
            />
            <HintCard
              title="Persistent session"
              text="Your token stays stored locally until you sign out."
            />
          </div>
        </DashboardCard>

        <AuthForm
          title="Sign in"
          description="Enter your credentials to continue."
          fields={loginFields}
          submitLabel="Sign in"
          submittingLabel="Signing in..."
          action={login}
          persistSession
          redirectOnSuccess
          setSession={setSession}
          successMessage="Signed in successfully."
        />
      </div>
    </AppShell>
  );
}

function HintCard({ title, text }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/4 p-4">
      <div className="text-sm font-bold text-white">{title}</div>
      <div className="mt-2 text-sm leading-6 text-zinc-200">{text}</div>
    </div>
  );
}
