import { formatDate, formatMoney, titleize } from "../../lib/format";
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
      emptyDescription="Payments appear after ride completion."
      columns={[
        { header: "Payment ID", render: (payment) => payment.id },
        { header: "Ride", render: (payment) => `#${payment.rideId}` },
        { header: "Amount", render: (payment) => formatMoney(payment.amount) },
        { header: "Method", render: (payment) => titleize(payment.paymentMethod) },
        { header: "Status", render: (payment) => <StatusBadge value={payment.paymentStatus} /> },
        { header: "Reference", render: (payment) => payment.transactionReference },
        { header: "Created", render: (payment) => formatDate(payment.createdAt) },
      ]}
    />
  );
}
