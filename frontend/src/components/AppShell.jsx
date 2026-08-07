import Navbar from "./Navbar";

export default function AppShell({ children, session, setSession }) {
  return (
    <div className="surface-grid min-h-screen bg-[var(--color-bg)]">
      <Navbar session={session} setSession={setSession} />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">{children}</main>
      <footer className="border-t border-black/8 bg-white/70 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="font-medium text-zinc-900">RIDEGO</div>
          <div>Ride booking, driver operations, and payments in one connected workflow.</div>
        </div>
      </footer>
    </div>
  );
}
