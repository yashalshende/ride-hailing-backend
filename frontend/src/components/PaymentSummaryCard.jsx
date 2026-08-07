import DashboardCard from "./DashboardCard";
import StatusBadge from "./StatusBadge";
import { formatDate, formatMoney } from "../lib/format";

export default function PaymentSummaryCard({ payment, ride }) {
  if (!ride) {
    return (
      <DashboardCard tone="light">
        <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Payment</div>
        <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">No payment yet</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-600">
          Payment details appear after a ride is completed.
        </p>
      </DashboardCard>
    );
  }

  return (
    <DashboardCard tone="light">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.26em] text-zinc-500">Payment</div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-black">
            {payment ? formatMoney(payment.amount) : "Pending completion"}
          </h3>
        </div>
        <StatusBadge value={payment?.paymentStatus || (ride?.status === "COMPLETED" ? "PENDING" : "NOT_READY")} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Detail label="Method" value={payment?.paymentMethod || "Generated on completion"} />
        <Detail label="Reference" value={payment?.transactionReference || "Not created yet"} />
        <Detail label="Created" value={payment ? formatDate(payment.createdAt) : "-"} />
        <Detail label="Ride" value={ride ? `#${ride.id}` : "-"} />
      </div>
    </DashboardCard>
  );
}

function Detail({ label, value }) {
  return (
    <div className="rounded-[22px] border border-zinc-200 bg-zinc-50 p-4">
      <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-zinc-500">{label}</div>
      <div className="mt-2 text-sm font-semibold text-black">{value}</div>
    </div>
  );
}
