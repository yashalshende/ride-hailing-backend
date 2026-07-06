import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

export default function ToastViewport({ toasts, onDismiss }) {
  const icons = {
    success: CheckCircle2,
    danger: AlertCircle,
    info: Info,
    warning: AlertCircle,
    neutral: Info,
  };

  const tones = {
    success: "border-emerald-400/30 bg-emerald-400/12 text-emerald-100",
    danger: "border-red-400/30 bg-red-500/12 text-red-100",
    warning: "border-amber-400/30 bg-amber-500/12 text-amber-100",
    info: "border-sky-400/30 bg-sky-500/12 text-sky-100",
    neutral: "border-white/10 bg-zinc-900/90 text-zinc-100",
  };

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-3">
      {toasts.map((toast) => {
        const Icon = icons[toast.tone] || Info;
        return (
          <div
            key={toast.id}
            className={[
              "toast-pop pointer-events-auto rounded-3xl border p-4 shadow-2xl shadow-black/30 backdrop-blur",
              tones[toast.tone] || tones.neutral,
            ].join(" ")}
          >
            <div className="flex items-start gap-3">
              <Icon className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold">{toast.title}</div>
                <div className="mt-1 text-sm opacity-90">{toast.message}</div>
              </div>
              <button
                className="rounded-full p-1 text-current/80 transition hover:bg-white/10"
                onClick={() => onDismiss(toast.id)}
                type="button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
