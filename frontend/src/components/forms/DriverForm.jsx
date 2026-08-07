import { registerDriver } from "../../api/authApi";
import {
  composeValidators,
  email,
  minLength,
  numberRange,
  phone,
  required,
} from "../../lib/validation";
import AuthForm from "./AuthForm";

const vehicleOptions = [
  { value: "BIKE", label: "Bike" },
  { value: "AUTO", label: "Auto" },
  { value: "MINI", label: "Mini" },
  { value: "SEDAN", label: "Sedan" },
  { value: "SUV", label: "SUV" },
  { value: "PREMIUM", label: "Premium" },
];

const driverFields = [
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
  {
    name: "vehicleNo",
    label: "Vehicle number",
    placeholder: "MH31AB1234",
    validate: required("Vehicle number is required."),
  },
  {
    name: "licenseNo",
    label: "License number",
    placeholder: "DL-1234567890",
    validate: required("License number is required."),
  },
  {
    name: "vehicleType",
    label: "Vehicle type",
    defaultValue: "",
    placeholder: "Select vehicle type",
    options: vehicleOptions,
    fullWidth: true,
    validate: required("Vehicle type is required."),
  },
  {
    name: "currentLatitude",
    label: "Current latitude",
    placeholder: "21.1458",
    inputMode: "decimal",
    description: "Required to match nearby ride requests.",
    validate: composeValidators(
      required("Current latitude is required."),
      numberRange({ min: -90, max: 90, message: "Latitude must be between -90 and 90." }),
    ),
  },
  {
    name: "currentLongitude",
    label: "Current longitude",
    placeholder: "79.0882",
    inputMode: "decimal",
    description: "Required to match nearby ride requests.",
    validate: composeValidators(
      required("Current longitude is required."),
      numberRange({ min: -180, max: 180, message: "Longitude must be between -180 and 180." }),
    ),
  },
  {
    name: "serviceRadiusKm",
    label: "Service radius (km)",
    defaultValue: "8",
    inputMode: "decimal",
    description: "Drivers must cover at least 1 kilometre.",
    validate: composeValidators(
      required("Service radius is required."),
      numberRange({ min: 1, message: "Service radius must be at least 1 kilometre." }),
    ),
  },
];

export default function DriverForm({
  title = "Create driver account",
  description = "Set up your driver profile and operating area.",
  submitLabel = "Create driver account",
  submittingLabel = "Creating account...",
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
      submittingLabel={submittingLabel}
      action={registerDriver}
      persistSession={persistSession}
      redirectOnSuccess={redirectOnSuccess}
      setSession={setSession}
      successMessage={successMessage}
      onSuccess={onSuccess}
    />
  );
}
