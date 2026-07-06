import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import { apiRequest, normalizePayload } from "../../lib/api";
import { roleHome, saveSession } from "../../lib/session";
import ActionButton from "../ActionButton";
import DashboardCard from "../DashboardCard";
import FormField from "../FormField";

const inputClassName =
  "h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 text-sm text-black outline-none transition placeholder:text-zinc-400 focus:border-zinc-900";

export default function AuthForm({
  title,
  description,
  fields,
  submitLabel,
  endpoint,
  setSession,
  persistSession = false,
  redirectOnSuccess = false,
  successMessage,
  onSuccess,
}) {
  const navigate = useNavigate();
  const { pushToast } = useToast();
  const [form, setForm] = useState(createInitialForm(fields));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isLoginForm = endpoint === "/auth/login";
  const showCredentialHint =
    isLoginForm && typeof error === "string" && error.toLowerCase().includes("bad credentials");

  useEffect(() => {
    setForm(createInitialForm(fields));
  }, [fields, endpoint]);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await apiRequest(endpoint, null, {
        method: "POST",
        body: normalizePayload(form),
      });

      if (persistSession) {
        saveSession(response);
        setSession?.(response);
      }

      pushToast({
        title: "Request successful",
        message: successMessage || `${title} finished successfully.`,
        tone: "success",
      });

      if (onSuccess) {
        await onSuccess(response);
      }

      if (persistSession && redirectOnSuccess) {
        navigate(roleHome(response.role), { replace: true });
      } else if (!persistSession) {
        setForm(createInitialForm(fields));
      }
    } catch (requestError) {
      setError(requestError.message);
      pushToast({
        title: "Request failed",
        message: requestError.message,
        tone: "danger",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardCard tone="light" className="fade-up">
      <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Access form</div>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-black">{title}</h2>
      <p className="mt-2 text-sm leading-7 text-zinc-600">{description}</p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          {fields.map((field) => (
            <div key={field.name} className={field.fullWidth ? "md:col-span-2" : ""}>
              <FormField label={field.label}>
                {field.options ? (
                  <select
                    className={inputClassName}
                    value={form[field.name]}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [field.name]: event.target.value }))
                    }
                  >
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    className={inputClassName}
                    type={field.type || "text"}
                    placeholder={field.placeholder}
                    autoComplete={field.type === "password" ? "current-password" : "email"}
                    value={form[field.name]}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [field.name]: event.target.value }))
                    }
                  />
                )}
              </FormField>
            </div>
          ))}
        </div>

        {error ? (
          <div
            className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            aria-live="polite"
          >
            {error}
            {showCredentialHint ? (
              <div className="mt-2 text-xs font-medium text-red-600">
                Admin demo login is case-sensitive. Use <span className="font-bold">admin@ridehailing.com</span> and <span className="font-bold">Admin@123</span>.
              </div>
            ) : null}
          </div>
        ) : null}

        <ActionButton className="w-full" type="submit" variant="secondary" disabled={loading}>
          {loading ? "Processing..." : submitLabel}
        </ActionButton>
      </form>
    </DashboardCard>
  );
}

function createInitialForm(fields) {
  return Object.fromEntries(fields.map((field) => [field.name, field.defaultValue ?? ""]));
}
