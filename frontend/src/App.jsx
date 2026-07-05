import { useEffect, useState } from "react";
import {
  ArrowRight,
  CarFront,
  CreditCard,
  LogOut,
  MapPinned,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";
import {
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";

const SESSION_KEY = "ride-hailing-session";

export default function App() {
  const [session, setSession] = useState(() => getSession());

  return (
    <Routes>
      <Route path="/" element={<LandingPage session={session} setSession={setSession} />} />
      <Route path="/login" element={<LoginPage session={session} setSession={setSession} />} />
      <Route
        path="/register/rider"
        element={<RegisterRiderPage session={session} setSession={setSession} />}
      />
      <Route
        path="/register/driver"
        element={<RegisterDriverPage session={session} setSession={setSession} />}
      />
      <Route
        path="/rider"
        element={<RiderDashboard session={session} setSession={setSession} />}
      />
      <Route
        path="/driver"
        element={<DriverDashboard session={session} setSession={setSession} />}
      />
      <Route
        path="/admin"
        element={<AdminDashboard session={session} setSession={setSession} />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function LandingPage({ session, setSession }) {
  const roleCards = [
    {
      title: "Rider workspace",
      text: "Book, track, and review every trip in one calm flow.",
      to: "/register/rider",
    },
    {
      title: "Driver console",
      text: "Stay available, grab nearby requests, and close rides fast.",
      to: "/register/driver",
    },
    {
      title: "Admin deck",
      text: "Watch riders, drivers, rides, and payouts together.",
      to: "/admin",
    },
  ];

  const features = [
    {
      icon: MapPinned,
      title: "Radius-aware matching",
      text: "Requests stay local, so the supply side feels responsive and believable.",
    },
    {
      icon: CreditCard,
      title: "Fare closes instantly",
      text: "Completed rides convert into clear fare and payment records without extra steps.",
    },
    {
      icon: ShieldCheck,
      title: "Clean role separation",
      text: "Rider, driver, and admin views feel distinct, focused, and production-minded.",
    },
  ];

  const vehicleClasses = [
    {
      title: "City Sedan",
      label: "Everyday trips",
      metric: "Fast pickups",
      kind: "sedan",
      tone: "orange",
    },
    {
      title: "Prime SUV",
      label: "Longer comfort rides",
      metric: "Roomy cabins",
      kind: "suv",
      tone: "sky",
    },
    {
      title: "Rapid Bike",
      label: "Dense city hops",
      metric: "Tight traffic wins",
      kind: "bike",
      tone: "emerald",
    },
  ];

  return (
    <AppShell session={session} setSession={setSession}>
      <section className="glass-panel mesh-sheen animate-rise relative overflow-hidden rounded-[36px] border border-white/80 px-6 py-10 shadow-2xl shadow-slate-900/10 sm:px-10 sm:py-14">
        <div className="animate-glow absolute -left-10 top-8 h-36 w-36 rounded-full bg-orange-300/35 blur-3xl" />
        <div className="animate-glow absolute -right-10 bottom-10 h-40 w-40 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div className="space-y-6 animate-rise-delay">
            <Pill tone="warning">Live dispatch surface</Pill>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
                Move riders, drivers, and operations through one sharp frontend.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-600">
                Bright enough for a presentation, structured enough for real API testing, and fast enough
                to feel live the moment someone signs in.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/login">
                <Button>
                  Open dispatch
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/register/rider">
                <Button variant="outline">Start with rider</Button>
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <MetricCard label="Role views" value="3" help="Rider, driver, admin" />
              <MetricCard label="Live port" value="8080" help="Frontend and APIs together" />
              <MetricCard label="Admin access" value="Ready" help="Instant sign-in available" />
            </div>
          </div>

          <HeroVehicleScene />
        </div>
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        {vehicleClasses.map((vehicle, index) => (
          <VehicleClassCard
            key={vehicle.title}
            title={vehicle.title}
            label={vehicle.label}
            metric={vehicle.metric}
            kind={vehicle.kind}
            tone={vehicle.tone}
            className={index === 1 ? "lg:-translate-y-3" : ""}
          />
        ))}
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        {roleCards.map((card) => (
          <PanelCard key={card.title} className="hover-lift">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                {card.title.includes("Rider") ? (
                  <UserRound className="h-5 w-5" />
                ) : card.title.includes("Driver") ? (
                  <CarFront className="h-5 w-5" />
                ) : (
                  <ShieldCheck className="h-5 w-5" />
                )}
              </div>
              <h3 className="text-xl font-bold">{card.title}</h3>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">{card.text}</p>
            <div className="mt-6">
              <Link to={card.to}>
                <Button variant="outline" className="w-full justify-center">
                  Open
                </Button>
              </Link>
            </div>
          </PanelCard>
        ))}
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <PanelCard key={feature.title} className="hover-lift">
              <div className="inline-flex rounded-2xl bg-sky-100 p-3 text-sky-700 animate-float">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{feature.text}</p>
            </PanelCard>
          );
        })}
      </section>
    </AppShell>
  );
}

function LoginPage({ session, setSession }) {
  if (session) {
    return <Navigate to={roleHome(session.role)} replace />;
  }
  return (
    <AuthLayout
      session={session}
      setSession={setSession}
      sideTitle="Sign in to your workspace."
      sideText="Switch between customer, captain, and operations views without leaving the app."
      hintTitle="Admin access"
      hints={["Email: admin@ridehailing.com", "Password: Admin@123"]}
      artKind="bike"
    >
      <AuthForm
        title="Login"
        description="Use your account to jump straight into the right surface."
        fields={[
          { name: "email", label: "Email", type: "email", placeholder: "name@example.com" },
          { name: "password", label: "Password", type: "password", placeholder: "Enter password" },
        ]}
        submitLabel="Login"
        endpoint="/auth/login"
        setSession={setSession}
      />
    </AuthLayout>
  );
}

function RegisterRiderPage({ session, setSession }) {
  if (session?.role === "ROLE_RIDER") {
    return <Navigate to="/rider" replace />;
  }
  return (
    <AuthLayout
      session={session}
      setSession={setSession}
      sideTitle="Create a rider account."
      sideText="Open a rider profile and start booking from a cleaner passenger view."
      hintTitle="Next up"
      hints={["Create a trip instantly.", "Track status and payment in one place."]}
      artKind="sedan"
    >
      <AuthForm
        title="Register rider"
        description="Set up the account and head straight into booking."
        fields={[
          { name: "name", label: "Full name", placeholder: "Aarav Rider" },
          { name: "email", label: "Email", type: "email", placeholder: "aarav.rider@example.com" },
          { name: "phone", label: "Phone", placeholder: "9876543210" },
          { name: "password", label: "Password", type: "password", placeholder: "secret123" },
        ]}
        submitLabel="Create rider account"
        endpoint="/auth/register/rider"
        setSession={setSession}
      />
    </AuthLayout>
  );
}

function RegisterDriverPage({ session, setSession }) {
  if (session?.role === "ROLE_DRIVER") {
    return <Navigate to="/driver" replace />;
  }
  return (
    <AuthLayout
      session={session}
      setSession={setSession}
      sideTitle="Create a driver account."
      sideText="Set vehicle details, drop in a service radius, and bring the supply side to life."
      hintTitle="Starter defaults"
      hints={["Coordinates are already filled.", "An 8 km radius works well for testing."]}
      artKind="suv"
    >
      <AuthForm
        title="Register driver"
        description="Create a captain profile ready for live requests."
        fields={[
          { name: "name", label: "Full name", placeholder: "Diya Driver" },
          { name: "email", label: "Email", type: "email", placeholder: "diya.driver@example.com" },
          { name: "phone", label: "Phone", placeholder: "9876500000" },
          { name: "password", label: "Password", type: "password", placeholder: "secret123" },
          { name: "vehicleNo", label: "Vehicle number", placeholder: "MH31AB1234" },
          { name: "licenseNo", label: "License number", placeholder: "LIC-778899" },
          { name: "currentLatitude", label: "Current latitude", placeholder: "21.1458" },
          { name: "currentLongitude", label: "Current longitude", placeholder: "79.0882" },
          { name: "serviceRadiusKm", label: "Service radius", placeholder: "8" },
        ]}
        submitLabel="Create driver account"
        endpoint="/auth/register/driver"
        setSession={setSession}
      />
    </AuthLayout>
  );
}

function RiderDashboard({ session, setSession }) {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [rides, setRides] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rideForm, setRideForm] = useState({
    pickupAddress: "Ramdeobaba University",
    dropAddress: "Sitabuldi",
    pickupLatitude: "21.1467",
    pickupLongitude: "79.0601",
    dropLatitude: "21.1463",
    dropLongitude: "79.0889",
    estimatedDistanceKm: "9.5",
    estimatedDurationMinutes: "22",
  });

  useEffect(() => {
    if (!session) {
      return;
    }
    if (session.role !== "ROLE_RIDER") {
      navigate(roleHome(session.role), { replace: true });
      return;
    }
    load();
  }, [session]);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const token = session.accessToken;
      const [me, rider, riderRides, riderPayments] = await Promise.all([
        apiRequest("/auth/me", token),
        apiRequest("/riders/me", token),
        apiRequest("/riders/me/rides", token),
        apiRequest("/payments/my", token),
      ]);
      setProfile({ ...me, riderId: rider.id, phone: rider.phone });
      setRides(riderRides);
      setPayments(riderPayments);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function createRide(event) {
    event.preventDefault();
    setError("");
    try {
      await apiRequest("/rides", session.accessToken, {
        method: "POST",
        body: normalizeForm(rideForm),
      });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function cancelRide(rideId) {
    setError("");
    try {
      await apiRequest(`/rides/${rideId}/cancel`, session.accessToken, { method: "PATCH" });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  const activeRide = rides.find((ride) =>
    ["REQUESTED", "ACCEPTED", "ONGOING"].includes(ride.status),
  );
  const totalSpent = payments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <AppShell session={session} setSession={setSession}>
      <PageHeading
        eyebrow="Rider workspace"
        title="Book trips and track the full ride lifecycle."
        description="Queue pickups, follow driver progress, and keep fare history close."
        action={<Button onClick={load}>Refresh data</Button>}
      />
      {error ? <ErrorBanner message={error} /> : null}
      <RoleHeroCard
        title="City ride mode"
        subtitle="Quick booking, clean status tracking, and a lighter payment trail."
        chips={["Pickup ready", "Live ride states", "Cashless closeout"]}
        kind="sedan"
        tone="orange"
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Current rider" value={profile?.name || "-"} help={profile?.email || "Loading profile"} />
        <MetricCard label="Total rides" value={rides.length} help="Trips tied to this rider" />
        <MetricCard label="Active ride" value={activeRide?.status || "None"} help={activeRide?.pickupAddress || "Ready to book"} />
        <MetricCard label="Payments" value={formatMoney(totalSpent)} help="Completed ride total" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <PanelCard>
          <SectionLabel>Create ride</SectionLabel>
          <p className="mt-2 text-sm text-slate-600">Set your route and send the request.</p>
          <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={createRide}>
            {Object.entries({
              pickupAddress: "Pickup address",
              dropAddress: "Drop address",
              pickupLatitude: "Pickup latitude",
              pickupLongitude: "Pickup longitude",
              dropLatitude: "Drop latitude",
              dropLongitude: "Drop longitude",
              estimatedDistanceKm: "Estimated distance (km)",
              estimatedDurationMinutes: "Estimated duration (minutes)",
            }).map(([key, label]) => (
              <Field key={key} label={label}>
                <Input
                  value={rideForm[key]}
                  onChange={(event) => setRideForm((current) => ({ ...current, [key]: event.target.value }))}
                />
              </Field>
            ))}
            <div className="sm:col-span-2">
              <Button className="w-full justify-center" type="submit">
                Create ride
              </Button>
            </div>
          </form>
        </PanelCard>

        <PanelCard>
          <SectionLabel>Rider profile</SectionLabel>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <InfoTile label="Rider ID" value={profile?.riderId || "-"} />
            <InfoTile label="User ID" value={profile?.id || session.userId || "-"} />
            <InfoTile label="Name" value={profile?.name || session.name} />
            <InfoTile label="Email" value={profile?.email || session.email} />
            <InfoTile label="Phone" value={profile?.phone || "-"} />
            <InfoTile label="Role" value={profile?.role || session.role} />
          </div>
        </PanelCard>
      </div>

      <div className="mt-8 space-y-6">
        <DataTable
          title="Ride history"
          description="Every ride accessible to the current rider."
          loading={loading}
          rows={rides}
          emptyText="No rides found yet."
          columns={[
            { header: "Ride", render: (ride) => ride.id },
            { header: "Status", render: (ride) => <StatusCell ride={ride} /> },
            { header: "Route", render: (ride) => `${ride.pickupAddress} -> ${ride.dropAddress}` },
            { header: "Driver", render: (ride) => ride.driverName || "Pending assignment" },
            { header: "Fare", render: (ride) => formatMoney(ride.finalFare) },
            {
              header: "Actions",
              render: (ride) =>
                ["REQUESTED", "ACCEPTED"].includes(ride.status) ? (
                  <Button variant="outline" size="sm" onClick={() => cancelRide(ride.id)}>
                    Cancel
                  </Button>
                ) : (
                  "-"
                ),
            },
          ]}
        />

        <DataTable
          title="Payment history"
          description="Payments for completed rides only."
          loading={loading}
          rows={payments}
          emptyText="No payments available yet."
          columns={[
            { header: "Payment ID", render: (payment) => payment.id },
            { header: "Ride ID", render: (payment) => payment.rideId },
            { header: "Amount", render: (payment) => formatMoney(payment.amount) },
            { header: "Method", render: (payment) => payment.paymentMethod },
            { header: "Status", render: (payment) => <Pill tone={statusTone(payment.paymentStatus)}>{payment.paymentStatus}</Pill> },
          ]}
        />
      </div>
    </AppShell>
  );
}

function DriverDashboard({ session, setSession }) {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [rides, setRides] = useState([]);
  const [nearby, setNearby] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [locationForm, setLocationForm] = useState({ latitude: "21.1501", longitude: "79.0855" });
  const [completeForms, setCompleteForms] = useState({});

  useEffect(() => {
    if (!session) {
      return;
    }
    if (session.role !== "ROLE_DRIVER") {
      navigate(roleHome(session.role), { replace: true });
      return;
    }
    load();
  }, [session]);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const token = session.accessToken;
      const [me, driver, driverRides, nearbyRides, driverPayments] = await Promise.all([
        apiRequest("/auth/me", token),
        apiRequest("/drivers/me", token),
        apiRequest("/drivers/me/rides", token),
        apiRequest("/drivers/me/nearby-requests", token),
        apiRequest("/payments/my", token),
      ]);
      setProfile({ ...me, ...driver });
      setRides(driverRides);
      setNearby(nearbyRides);
      setPayments(driverPayments);
      setLocationForm({
        latitude: String(driver.currentLatitude ?? "21.1501"),
        longitude: String(driver.currentLongitude ?? "79.0855"),
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function patch(path, body) {
    setError("");
    try {
      await apiRequest(path, session.accessToken, {
        method: "PATCH",
        body,
      });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  const activeRide = rides.find((ride) => ["ACCEPTED", "ONGOING"].includes(ride.status));
  const totalEarned = payments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <AppShell session={session} setSession={setSession}>
      <PageHeading
        eyebrow="Driver console"
        title="Manage requests, availability, and ride completion."
        description="Handle nearby demand, update your location, and close trips quickly."
        action={<Button onClick={load}>Refresh data</Button>}
      />
      {error ? <ErrorBanner message={error} /> : null}
      <RoleHeroCard
        title="Captain dispatch mode"
        subtitle="Nearby matching, cleaner location controls, and faster ride closure."
        chips={["Radius match", "Live position", "Fare complete"]}
        kind="suv"
        tone="sky"
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Current driver" value={profile?.name || "-"} help={profile?.email || "Loading profile"} />
        <MetricCard label="Availability" value={profile?.available ? "Available" : "Busy"} help={profile?.vehicleNo || "-"} />
        <MetricCard label="Nearby requests" value={nearby.length} help="Inside service radius" />
        <MetricCard label="Earnings" value={formatMoney(totalEarned)} help="Completed ride total" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <PanelCard>
          <SectionLabel>Driver controls</SectionLabel>
          <p className="mt-2 text-sm text-slate-600">Keep position and availability in sync.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Latitude">
              <Input
                value={locationForm.latitude}
                onChange={(event) => setLocationForm((current) => ({ ...current, latitude: event.target.value }))}
              />
            </Field>
            <Field label="Longitude">
              <Input
                value={locationForm.longitude}
                onChange={(event) => setLocationForm((current) => ({ ...current, longitude: event.target.value }))}
              />
            </Field>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() =>
                patch("/drivers/me/location", {
                  latitude: Number(locationForm.latitude),
                  longitude: Number(locationForm.longitude),
                })
              }
            >
              Update location
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                patch("/drivers/me/availability", {
                  available: !profile?.available,
                })
              }
            >
              Set {profile?.available ? "Unavailable" : "Available"}
            </Button>
          </div>
          {activeRide ? (
            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              Active ride #{activeRide.id}: {activeRide.status} from {activeRide.pickupAddress} to {activeRide.dropAddress}
            </div>
          ) : null}
        </PanelCard>

        <PanelCard>
          <SectionLabel>Driver profile</SectionLabel>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <InfoTile label="Driver ID" value={profile?.id || "-"} />
            <InfoTile label="Vehicle" value={profile?.vehicleNo || "-"} />
            <InfoTile label="License" value={profile?.licenseNo || "-"} />
            <InfoTile label="Latitude" value={profile?.currentLatitude ?? "-"} />
            <InfoTile label="Longitude" value={profile?.currentLongitude ?? "-"} />
            <InfoTile label="Radius" value={profile?.serviceRadiusKm ? `${profile.serviceRadiusKm} km` : "-"} />
          </div>
        </PanelCard>
      </div>

      <div className="mt-8 space-y-6">
        <DataTable
          title="Nearby requested rides"
          description="These are the rides available for this driver to accept."
          loading={loading}
          rows={nearby}
          emptyText="No nearby ride requests right now."
          columns={[
            { header: "Ride", render: (ride) => ride.id },
            { header: "Status", render: (ride) => <StatusCell ride={ride} /> },
            { header: "Route", render: (ride) => `${ride.pickupAddress} -> ${ride.dropAddress}` },
            { header: "Estimated km", render: (ride) => ride.estimatedDistanceKm },
            {
              header: "Action",
              render: (ride) => (
                <Button size="sm" variant="outline" onClick={() => patch(`/rides/${ride.id}/accept`)}>
                  Accept
                </Button>
              ),
            },
          ]}
        />

        <DataTable
          title="My rides"
          description="Accepted and completed rides handled by the logged-in driver."
          loading={loading}
          rows={rides}
          emptyText="No rides handled yet."
          columns={[
            { header: "Ride", render: (ride) => ride.id },
            { header: "Status", render: (ride) => <StatusCell ride={ride} /> },
            { header: "Rider", render: (ride) => ride.riderName },
            { header: "Route", render: (ride) => `${ride.pickupAddress} -> ${ride.dropAddress}` },
            { header: "Fare", render: (ride) => formatMoney(ride.finalFare) },
            {
              header: "Action",
              render: (ride) => (
                <div className="flex flex-wrap gap-2">
                  {ride.status === "ACCEPTED" ? (
                    <Button size="sm" variant="outline" onClick={() => patch(`/rides/${ride.id}/start`)}>
                      Start
                    </Button>
                  ) : null}
                  {ride.status === "ONGOING" ? (
                    <>
                      <Input
                        className="h-9 w-24"
                        placeholder="Km"
                        value={completeForms[ride.id]?.actualDistanceKm || ""}
                        onChange={(event) =>
                          setCompleteForms((current) => ({
                            ...current,
                            [ride.id]: { ...current[ride.id], actualDistanceKm: event.target.value },
                          }))
                        }
                      />
                      <Input
                        className="h-9 w-24"
                        placeholder="Min"
                        value={completeForms[ride.id]?.actualDurationMinutes || ""}
                        onChange={(event) =>
                          setCompleteForms((current) => ({
                            ...current,
                            [ride.id]: { ...current[ride.id], actualDurationMinutes: event.target.value },
                          }))
                        }
                      />
                      <Input
                        className="h-9 w-24"
                        placeholder="UPI"
                        value={completeForms[ride.id]?.paymentMethod || ""}
                        onChange={(event) =>
                          setCompleteForms((current) => ({
                            ...current,
                            [ride.id]: { ...current[ride.id], paymentMethod: event.target.value.toUpperCase() },
                          }))
                        }
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          patch(`/rides/${ride.id}/complete`, {
                            actualDistanceKm: Number(
                              completeForms[ride.id]?.actualDistanceKm || ride.estimatedDistanceKm || 10,
                            ),
                            actualDurationMinutes: Number(
                              completeForms[ride.id]?.actualDurationMinutes ||
                                ride.estimatedDurationMinutes ||
                                20,
                            ),
                            paymentMethod: completeForms[ride.id]?.paymentMethod || "UPI",
                          })
                        }
                      >
                        Complete
                      </Button>
                    </>
                  ) : null}
                  {ride.status !== "ACCEPTED" && ride.status !== "ONGOING" ? "-" : null}
                </div>
              ),
            },
          ]}
        />

        <DataTable
          title="Driver payments"
          description="Payments created for the driver's completed rides."
          loading={loading}
          rows={payments}
          emptyText="No driver payments found yet."
          columns={[
            { header: "Payment ID", render: (payment) => payment.id },
            { header: "Ride ID", render: (payment) => payment.rideId },
            { header: "Amount", render: (payment) => formatMoney(payment.amount) },
            { header: "Method", render: (payment) => payment.paymentMethod },
            { header: "Status", render: (payment) => <Pill tone={statusTone(payment.paymentStatus)}>{payment.paymentStatus}</Pill> },
          ]}
        />
      </div>
    </AppShell>
  );
}

function AdminDashboard({ session, setSession }) {
  const navigate = useNavigate();
  const [riders, setRiders] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [rides, setRides] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!session) {
      return;
    }
    if (session.role !== "ROLE_ADMIN") {
      navigate(roleHome(session.role), { replace: true });
      return;
    }
    load();
  }, [session]);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const token = session.accessToken;
      const [riderList, driverList, rideList, paymentList] = await Promise.all([
        apiRequest("/riders", token),
        apiRequest("/drivers", token),
        apiRequest("/rides", token),
        apiRequest("/payments", token),
      ]);
      setRiders(riderList);
      setDrivers(driverList);
      setRides(rideList);
      setPayments(paymentList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AppShell session={session} setSession={setSession}>
      <PageHeading
        eyebrow="Admin deck"
        title="Monitor the whole platform from one screen."
        description="Read rider demand, driver supply, and payout flow at a glance."
        action={<Button onClick={load}>Refresh data</Button>}
      />
      {error ? <ErrorBanner message={error} /> : null}
      <RoleHeroCard
        title="Operations pulse"
        subtitle="A fast snapshot of platform movement, fulfillment, and revenue."
        chips={["Supply watch", "Ride health", "Revenue flow"]}
        kind="bike"
        tone="emerald"
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Riders" value={riders.length} help="Registered rider profiles" />
        <MetricCard label="Drivers" value={drivers.length} help="Registered driver profiles" />
        <MetricCard label="Rides" value={rides.length} help="All ride records" />
        <MetricCard
          label="Payments"
          value={formatMoney(payments.reduce((sum, payment) => sum + payment.amount, 0))}
          help="Total completed revenue"
        />
      </div>

      <div className="mt-8 space-y-6">
        <DataTable
          title="Riders"
          description="Every rider record visible to admin."
          loading={loading}
          rows={riders}
          emptyText="No riders found."
          columns={[
            { header: "Rider ID", render: (row) => row.id },
            { header: "Name", render: (row) => row.name },
            { header: "Email", render: (row) => row.email },
            { header: "Phone", render: (row) => row.phone },
          ]}
        />
        <DataTable
          title="Drivers"
          description="Every driver record visible to admin."
          loading={loading}
          rows={drivers}
          emptyText="No drivers found."
          columns={[
            { header: "Driver ID", render: (row) => row.id },
            { header: "Name", render: (row) => row.name },
            { header: "Vehicle", render: (row) => row.vehicleNo },
            { header: "Availability", render: (row) => <Pill tone={row.available ? "success" : "warning"}>{row.available ? "AVAILABLE" : "BUSY"}</Pill> },
            { header: "Radius", render: (row) => `${row.serviceRadiusKm} km` },
          ]}
        />
        <DataTable
          title="Rides"
          description="All rides across the platform."
          loading={loading}
          rows={rides}
          emptyText="No rides found."
          columns={[
            { header: "Ride ID", render: (row) => row.id },
            { header: "Status", render: (row) => <StatusCell ride={row} /> },
            { header: "Rider", render: (row) => row.riderName },
            { header: "Driver", render: (row) => row.driverName || "Unassigned" },
            { header: "Fare", render: (row) => formatMoney(row.finalFare) },
          ]}
        />
        <DataTable
          title="Payments"
          description="All payment rows and transaction references."
          loading={loading}
          rows={payments}
          emptyText="No payments found."
          columns={[
            { header: "Payment ID", render: (row) => row.id },
            { header: "Ride ID", render: (row) => row.rideId },
            { header: "Amount", render: (row) => formatMoney(row.amount) },
            { header: "Method", render: (row) => row.paymentMethod },
            { header: "Status", render: (row) => <Pill tone={statusTone(row.paymentStatus)}>{row.paymentStatus}</Pill> },
          ]}
        />
      </div>
    </AppShell>
  );
}

function AuthLayout({ children, sideTitle, sideText, hintTitle, hints, session, setSession, artKind = "sedan" }) {
  return (
    <AppShell session={session} setSession={setSession}>
      <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
        <PanelCard className="self-start hover-lift">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">Access</div>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">{sideTitle}</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">{sideText}</p>
          <div className="mt-6">
            <CompactVehicleScene kind={artKind} />
          </div>
          <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-sm font-semibold">{hintTitle}</div>
            <div className="mt-2 space-y-1 text-sm text-slate-600">
              {hints.map((hint) => (
                <div key={hint}>{hint}</div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-orange-700">
            <Link to="/register/rider">Rider signup</Link>
            <Link to="/register/driver">Driver signup</Link>
            <Link to="/login">Login</Link>
          </div>
        </PanelCard>
        {children}
      </div>
    </AppShell>
  );
}

function AuthForm({ title, description, fields, submitLabel, endpoint, setSession }) {
  const navigate = useNavigate();
  const [form, setForm] = useState(() =>
    Object.fromEntries(fields.map((field) => [field.name, field.placeholder && isNumeric(field.placeholder) ? field.placeholder : ""])),
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setForm(
      Object.fromEntries(
        fields.map((field) => [
          field.name,
          field.name === "currentLatitude"
            ? "21.1458"
            : field.name === "currentLongitude"
              ? "79.0882"
              : field.name === "serviceRadiusKm"
                ? "8"
                : "",
        ]),
      ),
    );
  }, [endpoint]);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await apiRequest(endpoint, null, {
        method: "POST",
        body: normalizeForm(form),
      });
      saveSession(response);
      setSession(response);
      navigate(roleHome(response.role), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <PanelCard className="mx-auto w-full max-w-xl animate-rise-delay hover-lift">
      <SectionLabel>{title}</SectionLabel>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        {fields.map((field) => (
          <Field key={field.name} label={field.label}>
            <Input
              type={field.type || "text"}
              placeholder={field.placeholder}
              value={form[field.name]}
              onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}
            />
          </Field>
        ))}
        {error ? <ErrorBanner message={error} compact /> : null}
        <Button className="w-full justify-center" type="submit" disabled={loading}>
          {loading ? "Please wait..." : submitLabel}
        </Button>
      </form>
    </PanelCard>
  );
}

function AppShell({ children, session, setSession }) {
  const navigate = useNavigate();
  const navItems = [
    { to: "/", label: "Home", icon: CarFront },
    { to: "/rider", label: "Rider", icon: UserRound },
    { to: "/driver", label: "Driver", icon: UsersRound },
    { to: "/admin", label: "Admin", icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-white/70 bg-white/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <VehicleBadgeIcon />
            <div>
              <div className="text-sm font-bold uppercase tracking-[0.24em] text-orange-600">Ride Hailing</div>
              <div className="text-xs text-slate-500">Dispatch Studio</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition",
                      isActive ? "bg-white text-slate-900 shadow-md" : "text-slate-500 hover:bg-white/70",
                    ].join(" ")
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            {session ? (
              <>
                <div className="hidden text-right sm:block">
                  <div className="text-sm font-semibold">{session.name}</div>
                  <div className="text-xs text-slate-500">{session.email}</div>
                </div>
                <Pill tone={statusTone(session.role)}>{session.role.replace("ROLE_", "")}</Pill>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    clearSession();
                    setSession(null);
                    navigate("/login", { replace: true });
                  }}
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button size="sm">Open app</Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div>
        <div className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-orange-600">{eyebrow}</div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">{description}</p>
      </div>
      {action}
    </div>
  );
}

function PanelCard({ children, className = "" }) {
  return (
    <div
      className={[
        "glass-panel mesh-sheen hover-lift rounded-[28px] border border-white/70 p-6 shadow-2xl shadow-slate-900/10",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

function MetricCard({ label, value, help }) {
  return (
    <PanelCard className="animate-rise p-5">
      <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{label}</div>
      <div className="mt-3 text-3xl font-bold">{value}</div>
      <div className="mt-2 text-sm text-slate-500">{help}</div>
    </PanelCard>
  );
}

function TimelineStep({ number, text }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white/75 p-4 hover-lift">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
        {number}
      </div>
      <p className="text-sm leading-6 text-slate-600">{text}</p>
    </div>
  );
}

function SectionLabel({ children }) {
  return <h2 className="text-xl font-bold">{children}</h2>;
}

function Field({ label, children }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      {children}
    </div>
  );
}

function InfoTile({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/75 p-4">
      <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{label}</div>
      <div className="mt-2 text-sm font-semibold">{value}</div>
    </div>
  );
}

function DataTable({ title, description, columns, rows, emptyText, loading }) {
  return (
    <PanelCard>
      <SectionLabel>{title}</SectionLabel>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
      <div className="mt-6 overflow-x-auto">
        {loading ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-8 text-center text-sm text-slate-500">
            Loading...
          </div>
        ) : rows.length ? (
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-[0.18em] text-slate-500">
                {columns.map((column) => (
                  <th key={column.header} className="px-3 py-3 font-semibold">
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id ?? JSON.stringify(row)}
                  className="border-b border-slate-100 align-top transition hover:bg-white/70"
                >
                  {columns.map((column) => (
                    <td key={column.header} className="px-3 py-4">
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-8 text-center text-sm text-slate-500">
            {emptyText}
          </div>
        )}
      </div>
    </PanelCard>
  );
}

function StatusCell({ ride }) {
  return (
    <div className="space-y-1">
      <Pill tone={statusTone(ride.status)}>{ride.status}</Pill>
      <div className="text-xs text-slate-500">{formatDate(ride.requestedAt)}</div>
    </div>
  );
}

function Button({ children, variant = "default", size = "default", className = "", ...props }) {
  const variants = {
    default: "bg-orange-500 text-white shadow-lg shadow-orange-500/20 hover:-translate-y-0.5 hover:bg-orange-600",
    outline: "border border-slate-200 bg-white/80 text-slate-900 hover:-translate-y-0.5 hover:bg-white",
    secondary: "bg-sky-500 text-white shadow-lg shadow-sky-500/20 hover:-translate-y-0.5 hover:bg-sky-600",
  };
  const sizes = {
    default: "h-11 px-4 py-2",
    sm: "h-9 px-3 text-sm",
  };
  return (
    <button
      className={[
        "inline-flex items-center gap-2 rounded-xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}

function Input({ className = "", ...props }) {
  return (
    <input
      className={[
        "h-11 w-full rounded-xl border border-slate-200 bg-white/85 px-3 py-2 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200",
        className,
      ].join(" ")}
      {...props}
    />
  );
}

function Pill({ children, tone = "neutral", className = "" }) {
  const tones = {
    neutral: "bg-slate-200 text-slate-700",
    success: "bg-emerald-100 text-emerald-700",
    info: "bg-sky-100 text-sky-700",
    warning: "bg-amber-100 text-amber-700",
    danger: "bg-rose-100 text-rose-700",
  };
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.16em]",
        tones[tone],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}

function ErrorBanner({ message, compact = false }) {
  return (
    <div
      className={[
        "rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700",
        compact ? "" : "mb-6",
      ].join(" ")}
    >
      {message}
    </div>
  );
}

function RoleHeroCard({ title, subtitle, chips, kind, tone }) {
  return (
    <div className="mb-6 animate-rise">
      <PanelCard className="overflow-hidden">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Pill tone={tone === "sky" ? "info" : tone === "emerald" ? "success" : "warning"}>
              {tone === "sky" ? "Driver focus" : tone === "emerald" ? "Ops focus" : "Rider focus"}
            </Pill>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{subtitle}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
          <CompactVehicleScene kind={kind} tone={tone} />
        </div>
      </PanelCard>
    </div>
  );
}

function HeroVehicleScene() {
  return (
    <PanelCard className="relative overflow-hidden p-0">
      <div className="absolute left-6 top-6 flex flex-wrap gap-2">
        <SignalChip label="Rider online" tone="warning" />
        <SignalChip label="Driver ready" tone="info" />
        <SignalChip label="Trips settling" tone="success" />
      </div>
      <div className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-slate-300/80 to-transparent" />
      <div className="grid gap-6 p-6 pt-20">
        <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(145deg,#0f172a,#1e293b)] p-6 text-white">
          <div className="animate-glow absolute right-8 top-8 h-24 w-24 rounded-full bg-orange-400/25 blur-3xl" />
          <div className="animate-glow absolute bottom-6 left-8 h-24 w-24 rounded-full bg-sky-400/25 blur-3xl" />
          <svg viewBox="0 0 520 260" className="w-full">
            <defs>
              <linearGradient id="routeGlow" x1="0" x2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#f97316" stopOpacity="1" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <rect x="18" y="18" width="484" height="224" rx="28" fill="rgba(255,255,255,0.04)" />
            <path
              d="M68 172 C132 110, 198 188, 264 128 S396 72, 454 122"
              fill="none"
              stroke="url(#routeGlow)"
              strokeWidth="10"
              strokeLinecap="round"
              className="route-dash"
            />
            <circle cx="68" cy="172" r="11" fill="#fb923c" />
            <circle cx="264" cy="128" r="11" fill="#38bdf8" />
            <circle cx="454" cy="122" r="11" fill="#34d399" />
            <g transform="translate(74,122)" className="animate-float">
              <VehicleIllustration kind="sedan" />
            </g>
            <g transform="translate(230,74)" className="animate-float-slow">
              <VehicleIllustration kind="suv" />
            </g>
            <g transform="translate(378,90)" className="animate-drift">
              <VehicleIllustration kind="bike" />
            </g>
          </svg>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <SceneStat label="Fulfillment" value="Live" />
          <SceneStat label="Ride state" value="Tracked" />
          <SceneStat label="Payment state" value="Closed" />
        </div>
      </div>
    </PanelCard>
  );
}

function VehicleClassCard({ title, label, metric, kind, tone, className = "" }) {
  const pillTone = tone === "sky" ? "info" : tone === "emerald" ? "success" : "warning";
  return (
    <PanelCard className={`animate-rise ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <Pill tone={pillTone}>{label}</Pill>
          <h3 className="mt-4 text-2xl font-bold">{title}</h3>
          <p className="mt-2 text-sm text-slate-600">{metric}</p>
        </div>
        <div className="animate-float">
          <VehicleIllustration kind={kind} compact />
        </div>
      </div>
    </PanelCard>
  );
}

function CompactVehicleScene({ kind, tone = "orange" }) {
  const accent =
    tone === "sky"
      ? "from-sky-400/20 via-sky-100 to-white"
      : tone === "emerald"
        ? "from-emerald-400/20 via-emerald-100 to-white"
        : "from-orange-400/20 via-orange-100 to-white";

  return (
    <div className={`relative overflow-hidden rounded-[28px] border border-slate-200 bg-gradient-to-br ${accent} p-5`}>
      <div className="absolute inset-x-0 bottom-8 h-6 rounded-full bg-white/60 blur-xl" />
      <div className="absolute left-5 right-5 top-1/2 h-3 -translate-y-1/2 rounded-full bg-slate-900/10 road-stripes" />
      <div className="relative flex items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Vehicle layer</div>
          <div className="mt-2 text-lg font-bold text-slate-900">
            {kind === "suv" ? "High-capacity trip flow" : kind === "bike" ? "Fast lane mobility" : "Everyday city ride"}
          </div>
        </div>
        <div className="animate-float-slow">
          <VehicleIllustration kind={kind} />
        </div>
      </div>
    </div>
  );
}

function VehicleIllustration({ kind, compact = false }) {
  const baseClass = compact ? "h-[76px] w-[132px]" : "h-[94px] w-[160px]";

  if (kind === "bike") {
    return (
      <svg viewBox="0 0 180 110" className={baseClass} fill="none">
        <circle cx="44" cy="80" r="16" fill="#0f172a" />
        <circle cx="136" cy="80" r="16" fill="#0f172a" />
        <circle cx="44" cy="80" r="8" fill="#cbd5e1" />
        <circle cx="136" cy="80" r="8" fill="#cbd5e1" />
        <path d="M55 75 L84 48 L108 48 L124 73" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M84 48 L70 25" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
        <path d="M104 48 L122 31" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
        <path d="M60 75 L84 75" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
        <rect x="82" y="36" width="28" height="14" rx="7" fill="#f97316" />
      </svg>
    );
  }

  if (kind === "suv") {
    return (
      <svg viewBox="0 0 190 120" className={baseClass} fill="none">
        <ellipse cx="96" cy="97" rx="68" ry="10" fill="#0f172a" opacity="0.12" />
        <path
          d="M28 72 C28 58, 40 50, 58 50 H111 C126 50, 138 54, 146 64 L158 78 V88 H28 Z"
          fill="#0ea5e9"
        />
        <path d="M56 52 L74 34 H121 L139 52 Z" fill="#bae6fd" />
        <rect x="40" y="86" width="116" height="6" rx="3" fill="#082f49" opacity="0.38" />
        <circle cx="58" cy="90" r="17" fill="#0f172a" />
        <circle cx="132" cy="90" r="17" fill="#0f172a" />
        <circle cx="58" cy="90" r="8" fill="#cbd5e1" />
        <circle cx="132" cy="90" r="8" fill="#cbd5e1" />
        <rect x="144" y="69" width="10" height="10" rx="3" fill="#fb923c" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 190 120" className={baseClass} fill="none">
      <ellipse cx="95" cy="97" rx="64" ry="10" fill="#0f172a" opacity="0.12" />
      <path
        d="M30 75 C30 60, 41 52, 58 52 H103 C119 52, 132 57, 142 68 L152 80 V88 H30 Z"
        fill="#f97316"
      />
      <path d="M60 54 L78 37 H117 L136 54 Z" fill="#fed7aa" />
      <rect x="42" y="86" width="110" height="5" rx="3" fill="#7c2d12" opacity="0.38" />
      <circle cx="59" cy="90" r="16" fill="#0f172a" />
      <circle cx="128" cy="90" r="16" fill="#0f172a" />
      <circle cx="59" cy="90" r="7.5" fill="#cbd5e1" />
      <circle cx="128" cy="90" r="7.5" fill="#cbd5e1" />
      <rect x="143" y="71" width="8" height="8" rx="2.5" fill="#38bdf8" />
    </svg>
  );
}

function VehicleBadgeIcon() {
  return (
    <div className="rounded-2xl bg-orange-500 p-3 text-white shadow-lg shadow-orange-500/25">
      <svg viewBox="0 0 52 28" className="h-5 w-9" fill="none">
        <path
          d="M8 18 C8 13, 12 10, 18 10 H28 C33 10, 37 12, 40 16 L44 20 V22 H8 Z"
          fill="currentColor"
        />
        <path d="M18 10 L23 5 H33 L38 10 Z" fill="rgba(255,255,255,0.7)" />
        <circle cx="18" cy="22" r="4.5" fill="#0f172a" />
        <circle cx="36" cy="22" r="4.5" fill="#0f172a" />
        <circle cx="18" cy="22" r="2.1" fill="#e2e8f0" />
        <circle cx="36" cy="22" r="2.1" fill="#e2e8f0" />
      </svg>
    </div>
  );
}

function SignalChip({ label, tone }) {
  return (
    <span
      className={[
        "rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]",
        tone === "info"
          ? "border-sky-300/50 bg-sky-400/10 text-sky-100"
          : tone === "success"
            ? "border-emerald-300/50 bg-emerald-400/10 text-emerald-100"
            : "border-orange-300/50 bg-orange-400/10 text-orange-100",
      ].join(" ")}
    >
      {label}
    </span>
  );
}

function SceneStat({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/85 px-4 py-3">
      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">{label}</div>
      <div className="mt-2 text-lg font-bold text-slate-900">{value}</div>
    </div>
  );
}

function roleHome(role) {
  if (role === "ROLE_RIDER") return "/rider";
  if (role === "ROLE_DRIVER") return "/driver";
  if (role === "ROLE_ADMIN") return "/admin";
  return "/";
}

function statusTone(value = "") {
  const key = String(value).toUpperCase();
  if (["COMPLETED", "SUCCESS", "ROLE_ADMIN", "AVAILABLE"].includes(key)) return "success";
  if (["ONGOING", "ACCEPTED", "ROLE_DRIVER"].includes(key)) return "info";
  if (["REQUESTED", "ROLE_RIDER", "BUSY"].includes(key)) return "warning";
  if (["CANCELLED", "FAILED"].includes(key)) return "danger";
  return "neutral";
}

function getSession() {
  const raw = window.localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

function saveSession(session) {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function clearSession() {
  window.localStorage.removeItem(SESSION_KEY);
}

async function apiRequest(path, token, options = {}) {
  const headers = {};
  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(path, {
    method: options.method || "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await response.json() : await response.text();
  if (!response.ok) {
    const message =
      typeof data === "object" && data?.message
        ? data.message
        : typeof data === "string" && data
          ? data
          : `Request failed with status ${response.status}`;
    throw new Error(message);
  }
  return data;
}

function normalizeForm(form) {
  return Object.fromEntries(
    Object.entries(form).map(([key, value]) => {
      if (typeof value !== "string") {
        return [key, value];
      }
      const trimmed = value.trim();
      return [key, isNumeric(trimmed) ? Number(trimmed) : trimmed];
    }),
  );
}

function isNumeric(value) {
  return value !== "" && /^-?\d+(\.\d+)?$/.test(String(value));
}

function formatMoney(value) {
  if (value == null) return "-";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleString();
}
