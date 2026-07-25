export default function Table({ columns, data, onRowClick }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100">
            {columns.map((col, i) => (
              <th key={i} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rIdx) => (
            <tr
              key={rIdx}
              onClick={() => onRowClick?.(row)}
              className="border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              {columns.map((col, cIdx) => (
                <td key={cIdx} className="px-4 py-3.5 text-sm text-gray-700">
                  {col.render ? col.render(row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
