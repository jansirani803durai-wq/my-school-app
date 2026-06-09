export default function DataTable({ columns, rows, onEdit, onDelete }) {
  return <div className="tableWrap"><table><thead><tr>{columns.map(c => <th key={c.key}>{c.label}</th>)}<th>Action</th></tr></thead><tbody>{rows.length ? rows.map(row => <tr key={row.id}>{columns.map(c => <td key={c.key}>{row[c.key]}</td>)}<td><button className="mini edit" onClick={() => onEdit?.(row)}>Edit</button><button className="mini del" onClick={() => onDelete?.(row.id)}>Delete</button></td></tr>) : <tr><td colSpan={columns.length + 1} className="empty">No data found</td></tr>}</tbody></table></div>
}
