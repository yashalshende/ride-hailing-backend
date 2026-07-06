import { AlertTriangle } from "lucide-react";

export default function AlertBanner({ message }) {
  return (
    <div className="mb-6 rounded-[24px] border border-red-400/30 bg-red-500/10 px-4 py-4 text-red-100">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <div className="text-sm font-semibold">Something needs attention</div>
          <div className="mt-1 text-sm opacity-90">{message}</div>
        </div>
      </div>
    </div>
  );
}
