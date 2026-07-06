import AuthForm from "./AuthForm";

const riderFields = [
  { name: "name", label: "Full name", placeholder: "Aarav Rider" },
  { name: "email", label: "Email", type: "email", placeholder: "aarav.rider@example.com" },
  { name: "phone", label: "Phone", placeholder: "9876543210" },
  { name: "password", label: "Password", type: "password", placeholder: "secret123" },
];

export default function RiderForm({
  title = "Add rider",
  description = "Create a rider profile that can log in and book rides immediately.",
  submitLabel = "Create rider",
  persistSession = false,
  redirectOnSuccess = false,
  setSession,
  successMessage = "Rider account created.",
  onSuccess,
}) {
  return (
    <AuthForm
      title={title}
      description={description}
      fields={riderFields}
      submitLabel={submitLabel}
      endpoint="/auth/register/rider"
      persistSession={persistSession}
      redirectOnSuccess={redirectOnSuccess}
      setSession={setSession}
      successMessage={successMessage}
      onSuccess={onSuccess}
    />
  );
}
