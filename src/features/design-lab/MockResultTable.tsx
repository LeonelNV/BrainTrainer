interface MockResultTableProps {
  columns: readonly string[];
  rows: readonly (readonly string[])[];
  caption: string;
  className?: string;
  headClassName?: string;
}

/** Query result table. Scrolls horizontally on narrow screens instead of squeezing columns. */
export function MockResultTable({
  columns,
  rows,
  caption,
  className = '',
  headClassName = 'bg-(--lab-surface-2)',
}: MockResultTableProps) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className={headClassName}>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-3 py-2 font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-(--lab-border)">
              {row.map((cell, j) => (
                <td key={j} className="tabular px-3 py-2">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
