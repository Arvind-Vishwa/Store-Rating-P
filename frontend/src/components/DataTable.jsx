// columns example:
// [{ key: "name", label: "Name", sortable: true },
//  { key: "overall_rating", label: "Rating", sortable: true, sortKey: "rating" },
//  { key: "actions", label: "Actions", render: (row) => <button>...</button> }]

function DataTable({ columns, rows, sortBy, order, onSort, emptyText = "No records found" }) {
  // Click a header: same column → flip order, new column → start with asc
  const handleSort = (column) => {
    const key = column.sortKey || column.key;
    const newOrder = sortBy === key && order === "asc" ? "desc" : "asc";
    onSort(key, newOrder);
  };

  // Arrow shown next to sortable headers
  const getArrow = (column) => {
    const key = column.sortKey || column.key;
    if (sortBy !== key) return " ↕";
    return order === "asc" ? " ↑" : " ↓";
  };

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {columns.map((column) =>
              column.sortable ? (
                <th
                  key={column.key}
                  className="sortable"
                  onClick={() => handleSort(column)}
                >
                  {column.label}
                  {getArrow(column)}
                </th>
              ) : (
                <th key={column.key}>{column.label}</th>
              )
            )}
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-muted" style={{ textAlign: "center" }}>
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id}>
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.render ? column.render(row) : row[column.key] ?? "-"}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;