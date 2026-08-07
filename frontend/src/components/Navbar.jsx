import { ArrowRight, CarFront, LogOut, Menu, ShieldCheck, UserRound, UsersRound, X } from "lucide-react";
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
    <header className="sticky top-0 z-30 border-b border-white/8 bg-[rgba(17,17,17,0.94)] backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3" aria-label="Open RIDEGO home">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-black shadow-lg shadow-black/30">
                <CarFront className="h-6 w-6" />
              </div>
              <div>
                <div className="font-display text-[20px] font-extrabold leading-none tracking-[-0.03em] text-white">
                  RIDEGO
                </div>
                <div className="text-xs text-zinc-200">Ride-hailing platform</div>
              </div>
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="button-press inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] lg:hidden"
              onClick={() => setMenuOpen((current) => !current)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={navTarget(item.to, item.role, session)}
                  className={({ isActive }) =>
                    [
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold tracking-[-0.01em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
                      isActive
                        ? "border-[var(--color-accent)] bg-[rgba(151,194,77,0.14)] text-white shadow-[0_0_0_1px_rgba(151,194,77,0.2)_inset]"
                        : "border-white/10 bg-white/4 text-zinc-200 hover:border-white/16 hover:bg-white/8 hover:text-white",
                    ].join(" ")
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {session ? (
              <>
                <div className="max-w-[240px] rounded-[22px] border border-white/10 bg-white/5 px-4 py-2.5 text-right">
                  <div className="text-sm font-semibold text-white">{session.name}</div>
                  <div className="mt-1 truncate text-xs text-zinc-200">{session.email}</div>
                </div>
                <StatusBadge value={session.role} tone="neutral" />
                <ActionButton variant="ghost" size="sm" onClick={logout}>
                  <LogOut className="h-4 w-4" />
                  Log out
                </ActionButton>
              </>
            ) : (
              <>
                <Link to="/login">
                  <ActionButton variant="ghost" size="sm">
                    Sign in
                  </ActionButton>
                </Link>
                <Link to="/register/rider">
                  <ActionButton variant="primary" size="sm">
                    Get started
                    <ArrowRight className="h-4 w-4" />
                  </ActionButton>
                </Link>
              </>
            )}
          </div>
        </div>

        <div
          id="mobile-nav"
          className={[
            "overflow-hidden transition-[max-height,opacity,margin] duration-200 lg:hidden",
            menuOpen ? "mt-4 max-h-[520px] opacity-100" : "max-h-0 opacity-0",
          ].join(" ")}
        >
          <div className="rounded-[26px] border border-white/10 bg-[var(--color-surface)] p-4 shadow-[0_24px_64px_-34px_rgba(0,0,0,0.46)]">
            <nav className="grid gap-2" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.to}
                    to={navTarget(item.to, item.role, session)}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      [
                        "inline-flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold tracking-[-0.01em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
                        isActive
                          ? "border-[var(--color-accent)] bg-[rgba(151,194,77,0.14)] text-white"
                          : "border-white/10 bg-white/4 text-zinc-200 hover:border-white/14 hover:bg-white/8 hover:text-white",
                      ].join(" ")
                    }
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-white/10 pt-4">
              {session ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-white">{session.name}</div>
                    <div className="truncate text-xs text-zinc-200">{session.email}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge value={session.role} tone="neutral" />
                    <ActionButton variant="ghost" size="sm" onClick={logout}>
                      <LogOut className="h-4 w-4" />
                    </ActionButton>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="flex-1">
                    <ActionButton variant="ghost" size="sm" className="w-full">
                      Sign in
                    </ActionButton>
                  </Link>
                  <Link to="/register/rider" onClick={() => setMenuOpen(false)} className="flex-1">
                    <ActionButton variant="primary" size="sm" className="w-full">
                      Get started
                    </ActionButton>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
