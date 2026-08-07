import { AlertTriangle } from "lucide-react";

export default function AlertBanner({ title = "Something needs attention", message }) {
  return (
    <div className="mb-6 rounded-[22px] border border-red-200 bg-white px-4 py-4 text-red-700 shadow-[0_16px_40px_-32px_rgba(220,38,38,0.5)]">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 text-sm">{message}</div>
        </div>
      </div>
    </div>
  );
}
