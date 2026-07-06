import { CarFront, LogOut, Menu, ShieldCheck, UserRound, UsersRound, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { clearSession, navTarget } from "../lib/session";
import ActionButton from "./ActionButton";
import StatusBadge from "./StatusBadge";

const navItems = [
  { to: "/", label: "Home", icon: CarFront },
  { to: "/rider", label: "Rider", icon: UserRound, role: "ROLE_RIDER" },
  { to: "/driver", label: "Driver", icon: UsersRound, role: "ROLE_DRIVER" },
  { to: "/admin", label: "Admin", icon: ShieldCheck, role: "ROLE_ADMIN" },
];

export default function Navbar({ session, setSession }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function logout() {
    clearSession();
    setSession(null);
    navigate("/login", { replace: true });
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border-dark)] bg-[rgba(10,11,13,0.88)] backdrop-blur-xl">
      <div className="mx-auto max-w-[1280px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3" aria-label="Open RideGo home">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-card-light)] text-black shadow-lg shadow-black/30">
                <CarFront className="h-6 w-6" />
              </div>
              <div>
                <div className="eyebrow-label text-[11px] font-semibold text-[var(--color-accent)]">
                  RideGo
                </div>
                <div className="font-display text-[22px] font-extrabold leading-none tracking-[-0.03em] text-white">
                  Ride Hailing
                </div>
              </div>
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="button-press inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--color-border-dark)] bg-white/4 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] lg:hidden"
              onClick={() => setMenuOpen((current) => !current)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <nav className="hidden items-center gap-2 lg:flex lg:justify-center" aria-label="Primary role navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={navTarget(item.to, item.role, session)}
                  aria-label={`Open ${item.label} page`}
                  className={({ isActive }) =>
                    [
                      "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold tracking-[-0.01em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
                      isActive
                        ? "border-[var(--color-accent)] bg-[rgba(46,219,147,0.12)] text-white shadow-[0_0_0_1px_rgba(46,219,147,0.22)_inset]"
                        : "border-[var(--color-border-dark)] bg-white/4 text-[var(--color-text-secondary)] hover:border-white/14 hover:bg-white/8 hover:text-white",
                    ].join(" ")
                  }
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {session ? (
              <>
                <div className="rounded-[22px] border border-[var(--color-border-dark)] bg-white/4 px-4 py-2.5 text-right">
                  <div className="text-sm font-semibold text-white">{session.name}</div>
                  <div className="mt-1 text-xs text-[var(--color-text-secondary)]">{session.email}</div>
                </div>
                <StatusBadge value={session.role} />
                <ActionButton variant="ghost" size="sm" onClick={logout} aria-label="Logout current user">
                  <LogOut className="h-4 w-4" />
                  Logout
                </ActionButton>
              </>
            ) : (
              <Link to="/login">
                <ActionButton variant="primary" size="sm">
                  Open App
                </ActionButton>
              </Link>
            )}
          </div>
        </div>

        <div
          id="mobile-nav"
          className={[
            "overflow-hidden transition-[max-height,opacity,margin] duration-200 lg:hidden",
            menuOpen ? "mt-4 max-h-[460px] opacity-100" : "max-h-0 opacity-0",
          ].join(" ")}
        >
          <div className="rounded-[26px] border border-[var(--color-border-dark)] bg-[var(--color-surface)] p-4 shadow-[0_24px_64px_-34px_rgba(0,0,0,0.46)]">
            <nav className="grid gap-2" aria-label="Mobile role navigation">
              {navItems.map((item) => {
                const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={navTarget(item.to, item.role, session)}
                  aria-label={`Open ${item.label} page`}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                      [
                        "inline-flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold tracking-[-0.01em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
                        isActive
                          ? "border-[var(--color-accent)] bg-[rgba(46,219,147,0.12)] text-white"
                          : "border-[var(--color-border-dark)] bg-white/4 text-[var(--color-text-secondary)] hover:border-white/14 hover:bg-white/8 hover:text-white",
                      ].join(" ")
                    }
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {item.label}
                    </span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--color-border-dark)] pt-4">
              {session ? (
                <>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-white">{session.name}</div>
                    <div className="truncate text-xs text-[var(--color-text-secondary)]">{session.email}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge value={session.role} />
                    <ActionButton variant="ghost" size="sm" onClick={logout} aria-label="Logout current user">
                      <LogOut className="h-4 w-4" />
                    </ActionButton>
                  </div>
                </>
              ) : (
                <Link to="/login" onClick={() => setMenuOpen(false)}>
                  <ActionButton variant="primary" size="sm">
                    Open App
                  </ActionButton>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
