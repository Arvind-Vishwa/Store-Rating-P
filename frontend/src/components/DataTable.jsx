function DataTable({ columns, rows, sortBy, order, onSort, emptyText = "No records found" }) {
  const handleSort = (column) => {
    const key = column.sortKey || column.key;
    const newOrder = sortBy === key && order === "asc" ? "desc" : "asc";
    onSort(key, newOrder);
  };

  const getArrow = (column) => {
    const key = column.sortKey || column.key;
    if (sortBy !== key) return " ↕";
    return order === "asc" ? " ↑" : " ↓";
  };

  const alignClass = (column) => (column.align === "center" ? "center" : "");

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`${column.sortable ? "sortable" : ""} ${alignClass(column)}`}
                onClick={column.sortable ? () => handleSort(column) : undefined}
              >
                {column.label}
                {column.sortable && getArrow(column)}
              </th>
            ))}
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
                  <td key={column.key} className={alignClass(column)} data-label={column.label}>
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