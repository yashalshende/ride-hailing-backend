import DataTable from "../DataTable";

export default function RiderList({ riders, loading }) {
  return (
    <DataTable
      title="All riders"
      description="Registered rider accounts."
      rows={riders}
      loading={loading}
      emptyTitle="No riders found"
      emptyDescription="Rider records will appear here after registration."
      columns={[
        { header: "Rider ID", render: (rider) => rider.id },
        { header: "User ID", render: (rider) => rider.userId },
        { header: "Name", render: (rider) => rider.name },
        { header: "Email", render: (rider) => rider.email },
        { header: "Phone", render: (rider) => rider.phone },
      ]}
    />
  );
}
