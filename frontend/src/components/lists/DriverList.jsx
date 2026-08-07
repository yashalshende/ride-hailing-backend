import StatusBadge from "../StatusBadge";
import DataTable from "../DataTable";

export default function DriverList({ drivers, loading }) {
  return (
    <DataTable
      title="All drivers"
      description="Driver profiles, vehicles, and operating coverage."
      rows={drivers}
      loading={loading}
      emptyTitle="No drivers found"
      emptyDescription="Driver records will appear here after registration."
      columns={[
        { header: "Driver ID", render: (driver) => driver.id },
        { header: "Name", render: (driver) => driver.name },
        { header: "Email", render: (driver) => driver.email },
        { header: "Vehicle", render: (driver) => driver.vehicleNo },
        { header: "Availability", render: (driver) => <StatusBadge value={driver.available ? "AVAILABLE" : "BUSY"} /> },
        { header: "Radius", render: (driver) => `${driver.serviceRadiusKm} km` },
      ]}
    />
  );
}
