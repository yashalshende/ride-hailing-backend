import Navbar from "./Navbar";

export default function AppShell({ children, session, setSession }) {
  return (
    <div className="surface-grid min-h-screen bg-transparent">
      <Navbar session={session} setSession={setSession} />
      <main className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">{children}</main>
    </div>
  );
}
