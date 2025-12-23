export default function TableView({ data, columns }) {
  return (
    <table border="1" cellPadding="5" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          {columns.map(c => (
            <th key={c.key} style={{ padding: "8px", textAlign: "left", background: "#f5f5f5" }}>
              {c.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map(d => (
          <tr key={d.id}>
            {columns.map(c => (
              <td
                key={c.key}
                style={{ padding: "8px", border: "1px solid #ddd" }}
              >
                {c.render ? c.render(d[c.key]) : d[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}