export const Table = ({ columns, data, keyExtractor, emptyMessage }) => {
  if (!data || data.length === 0) {
    return <div className="p-4 text-center text-secondary">{emptyMessage || 'No data available'}</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th key={index}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={keyExtractor(row)}>
              {columns.map((col, index) => (
                <td key={index}>
                  {col.render ? col.render(row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
