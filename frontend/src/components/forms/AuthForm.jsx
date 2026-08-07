import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import { normalizePayload } from "../../lib/api";
import { roleHome, saveSession } from "../../lib/session";
import ActionButton from "../ActionButton";
import DashboardCard from "../DashboardCard";
import FormField from "../FormField";
import { Input } from "../ui/input";
import { Select } from "../ui/select";

export default function AuthForm({
  title,
  description,
  fields,
  submitLabel,
  submittingLabel,
  action,
  setSession,
  persistSession = false,
  redirectOnSuccess = false,
  successMessage,
  onSuccess,
}) {
  const navigate = useNavigate();
  const { pushToast } = useToast();
  const [form, setForm] = useState(createInitialForm(fields));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [requestError, setRequestError] = useState("");

  useEffect(() => {
    setForm(createInitialForm(fields));
    setErrors({});
    setTouched({});
    setRequestError("");
  }, [fields, title]);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));

    if (touched[name]) {
      const field = fields.find((item) => item.name === name);
      const fieldError = validateField(field, value, { ...form, [name]: value });
      setErrors((current) => ({ ...current, [name]: fieldError }));
    }
  }

  function markFieldTouched(name) {
    const field = fields.find((item) => item.name === name);
    const fieldError = validateField(field, form[name], form);

    setTouched((current) => ({ ...current, [name]: true }));
    setErrors((current) => ({ ...current, [name]: fieldError }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateForm(fields, form);
    const hasErrors = Object.values(nextErrors).some(Boolean);

    setErrors(nextErrors);
    setTouched(Object.fromEntries(fields.map((field) => [field.name, true])));
    setRequestError("");

    if (hasErrors) {
      return;
    }

    setLoading(true);

    try {
      const response = await action(normalizePayload(form));

      if (persistSession) {
        saveSession(response);
        setSession?.(response);
      }

      pushToast({
        title: "Saved successfully",
        message: successMessage || `${title} completed successfully.`,
        tone: "success",
      });

      if (onSuccess) {
        await onSuccess(response);
      }

      if (persistSession && redirectOnSuccess) {
        navigate(roleHome(response.role), { replace: true });
      } else if (!persistSession) {
        setForm(createInitialForm(fields));
        setTouched({});
        setErrors({});
      }
    } catch (error) {
      setRequestError(error.message);
      pushToast({
        title: "Request failed",
        message: error.message,
        tone: "danger",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardCard tone="light" className="fade-up">
      <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">
        Secure access
      </div>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black">{title}</h2>
      {description ? <p className="mt-2 text-sm leading-6 text-zinc-600">{description}</p> : null}

      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 md:grid-cols-2">
          {fields.map((field) => {
            const error = touched[field.name] ? errors[field.name] : "";
            const fieldValue = form[field.name];

            return (
              <div key={field.name} className={field.fullWidth ? "md:col-span-2" : ""}>
                <FormField
                  label={field.label}
                  error={error}
                  hint={field.description}
                >
                  {field.options ? (
                    <Select
                      value={fieldValue}
                      aria-invalid={Boolean(error)}
                      onChange={(event) => updateField(field.name, event.target.value)}
                      onBlur={() => markFieldTouched(field.name)}
                    >
                      {field.placeholder ? (
                        <option value="" disabled>
                          {field.placeholder}
                        </option>
                      ) : null}
                      {field.options.map((option) => (
                        <option key={option.value ?? option} value={option.value ?? option}>
                          {option.label ?? option}
                        </option>
                      ))}
                    </Select>
                  ) : (
                    <Input
                      type={field.type || "text"}
                      inputMode={field.inputMode}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      min={field.min}
                      max={field.max}
                      step={field.step}
                      value={fieldValue}
                      aria-invalid={Boolean(error)}
                      onChange={(event) => updateField(field.name, event.target.value)}
                      onBlur={() => markFieldTouched(field.name)}
                    />
                  )}
                </FormField>
              </div>
            );
          })}
        </div>

        {requestError ? (
          <div
            className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            aria-live="polite"
          >
            {requestError}
          </div>
        ) : null}

        <ActionButton className="w-full" type="submit" variant="primary" disabled={loading}>
          {loading ? submittingLabel || "Saving..." : submitLabel}
        </ActionButton>
      </form>
    </DashboardCard>
  );
}

function createInitialForm(fields) {
  return Object.fromEntries(fields.map((field) => [field.name, field.defaultValue ?? ""]));
}

function validateForm(fields, values) {
  return Object.fromEntries(
    fields.map((field) => [field.name, validateField(field, values[field.name], values)]),
  );
}

function validateField(field, value, values) {
  if (!field?.validate) {
    return "";
  }

  return field.validate(value, values) || "";
}
