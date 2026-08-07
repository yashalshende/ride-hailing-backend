import { registerRider } from "../../api/authApi";
import { composeValidators, email, minLength, phone, required } from "../../lib/validation";
import AuthForm from "./AuthForm";

const riderFields = [
  {
    name: "name",
    label: "Full name",
    placeholder: "Enter your full name",
    autoComplete: "name",
    validate: required("Full name is required."),
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "name@example.com",
    autoComplete: "email",
    validate: composeValidators(
      required("Email is required."),
      email(),
    ),
  },
  {
    name: "phone",
    label: "Phone",
    placeholder: "9876543210",
    inputMode: "numeric",
    autoComplete: "tel",
    description: "Use 10 to 15 digits.",
    validate: composeValidators(
      required("Phone is required."),
      phone(),
    ),
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter a secure password",
    autoComplete: "new-password",
    description: "Use at least 6 characters.",
    validate: composeValidators(
      required("Password is required."),
      minLength(6, "Password must contain at least 6 characters."),
    ),
  },
];

export default function RiderForm({
  title = "Create rider account",
  description = "Set up your rider profile to start booking.",
  submitLabel = "Create rider account",
  submittingLabel = "Creating account...",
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
      submittingLabel={submittingLabel}
      action={registerRider}
      persistSession={persistSession}
      redirectOnSuccess={redirectOnSuccess}
      setSession={setSession}
      successMessage={successMessage}
      onSuccess={onSuccess}
    />
  );
}
