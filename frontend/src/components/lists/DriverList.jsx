import StatusBadge from "../StatusBadge";
import DataTable from "../DataTable";

export default function DriverList({ drivers, loading }) {
  return (
    <DataTable
      title="All drivers"
      description="Driver profiles, vehicles, and service radius details."
      rows={drivers}
      loading={loading}
      emptyTitle="No drivers found"
      emptyDescription="Create a driver account to populate this list."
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
