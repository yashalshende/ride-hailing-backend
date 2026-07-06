import AuthForm from "./AuthForm";

const driverFields = [
  { name: "name", label: "Full name", placeholder: "Diya Driver" },
  { name: "email", label: "Email", type: "email", placeholder: "diya.driver@example.com" },
  { name: "phone", label: "Phone", placeholder: "9876500000" },
  { name: "password", label: "Password", type: "password", placeholder: "secret123" },
  { name: "vehicleNo", label: "Vehicle number", placeholder: "MH31AB1234" },
  { name: "licenseNo", label: "License number", placeholder: "LIC-778899" },
  { name: "currentLatitude", label: "Current latitude", defaultValue: "21.1458" },
  { name: "currentLongitude", label: "Current longitude", defaultValue: "79.0882" },
  { name: "serviceRadiusKm", label: "Service radius (km)", defaultValue: "8" },
];

export default function DriverForm({
  title = "Add driver",
  description = "Create a driver profile with vehicle details and a working service radius.",
  submitLabel = "Create driver",
  persistSession = false,
  redirectOnSuccess = false,
  setSession,
  successMessage = "Driver account created.",
  onSuccess,
}) {
  return (
    <AuthForm
      title={title}
      description={description}
      fields={driverFields}
      submitLabel={submitLabel}
      endpoint="/auth/register/driver"
      persistSession={persistSession}
      redirectOnSuccess={redirectOnSuccess}
      setSession={setSession}
      successMessage={successMessage}
      onSuccess={onSuccess}
    />
  );
}
