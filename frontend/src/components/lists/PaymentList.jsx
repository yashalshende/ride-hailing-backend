import { formatDate, formatMoney } from "../../lib/format";
import ActionButton from "../ActionButton";
import DataTable from "../DataTable";
import StatusBadge from "../StatusBadge";

export default function PaymentList({ payments, loading, title, description }) {
  return (
    <DataTable
      title={title}
      description={description}
      rows={payments}
      loading={loading}
      emptyTitle="No payments found"
      emptyDescription="Payments are created automatically when a ride is completed."
      columns={[
        { header: "Payment ID", render: (payment) => payment.id },
        { header: "Ride ID", render: (payment) => payment.rideId },
        { header: "Amount", render: (payment) => formatMoney(payment.amount) },
        { header: "Method", render: (payment) => payment.paymentMethod },
        { header: "Status", render: (payment) => <StatusBadge value={payment.paymentStatus} /> },
        { header: "Reference", render: (payment) => payment.transactionReference },
        { header: "Created", render: (payment) => formatDate(payment.createdAt) },
        {
          header: "Action",
          render: (payment) => (
            <ActionButton size="sm" variant="outline" disabled={payment.paymentStatus === "SUCCESS"}>
              {payment.paymentStatus === "SUCCESS" ? "Paid" : "Mark as paid"}
            </ActionButton>
          ),
        },
      ]}
    />
  );
}
