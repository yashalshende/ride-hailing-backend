import DashboardCard from "./DashboardCard";
import EmptyState from "./EmptyState";
import Loading from "./Loading";
import SectionHeading from "./SectionHeading";

export default function DataTable({
  title,
  description,
  columns,
  rows,
  loading,
  emptyTitle = "Nothing here yet",
  emptyDescription = "Add data to continue.",
}) {
  const safeRows = rows ?? [];

  return (
    <DashboardCard tone="light">
      <SectionHeading title={title} description={description} />

      {loading ? (
        <Loading label="Loading results" />
      ) : safeRows.length ? (
        <>
          <div className="space-y-3 md:hidden">
            {safeRows.map((row) => (
              <div
                key={row.id ?? JSON.stringify(row)}
                className="rounded-[22px] border border-zinc-200 bg-zinc-50 p-4"
              >
                <div className="space-y-3">
                  {columns.map((column) => (
                    <div key={column.header}>
                      <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-zinc-500">
                        {column.header}
                      </div>
                      <div className="mt-1 text-sm text-black">{column.render(row)}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="min-w-full text-left text-sm text-black">
              <thead>
                <tr className="border-b border-zinc-200 text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  {columns.map((column) => (
                    <th key={column.header} className="px-3 py-3 font-bold">
                      {column.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {safeRows.map((row) => (
                  <tr
                    key={row.id ?? JSON.stringify(row)}
                    className="border-b border-zinc-100 align-top transition hover:bg-zinc-50"
                  >
                    {columns.map((column) => (
                      <td key={column.header} className="px-3 py-4">
                        {column.render(row)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <EmptyState title={emptyTitle} description={emptyDescription} />
      )}
    </DashboardCard>
  );
}
