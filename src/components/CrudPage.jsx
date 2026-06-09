import { useMemo, useState } from 'react';
import DataTable from './DataTable.jsx';

export default function CrudPage({ title, subtitle, storageKey, initialData, fields, columns }) {
  const [rows, setRows] = useState(() => JSON.parse(localStorage.getItem(storageKey) || 'null') || initialData);
  const [form, setForm] = useState(fields.reduce((a, f) => ({ ...a, [f.name]: '' }), {}));
  const [editId, setEditId] = useState(null);
  const [query, setQuery] = useState('');
  const save = next => { setRows(next); localStorage.setItem(storageKey, JSON.stringify(next)); };
  const filtered = useMemo(() => rows.filter(r => Object.values(r).join(' ').toLowerCase().includes(query.toLowerCase())), [rows, query]);
  const submit = e => { e.preventDefault(); if (fields.some(f => !String(form[f.name] || '').trim())) return alert('Please fill all fields'); if (editId) save(rows.map(r => r.id === editId ? { ...form, id: editId } : r)); else save([{ ...form, id: Date.now() }, ...rows]); setForm(fields.reduce((a, f) => ({ ...a, [f.name]: '' }), {})); setEditId(null); };
  const edit = row => { setForm(row); setEditId(row.id); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const del = id => { if (confirm('Delete this record?')) save(rows.filter(r => r.id !== id)); };
  const reset = () => { save(initialData); setForm(fields.reduce((a, f) => ({ ...a, [f.name]: '' }), {})); setEditId(null); };
  return <section className="page"><div className="pageHead"><div><h1>{title}</h1><p>{subtitle}</p></div><button className="primary" onClick={reset}>Reset Data</button></div><div className="grid two"><form className="card form" onSubmit={submit}><h3>{editId ? 'Update Record' : 'Add New Record'}</h3>{fields.map(f => <label key={f.name}>{f.label}<input type={f.type || 'text'} value={form[f.name] || ''} onChange={e => setForm({ ...form, [f.name]: e.target.value })} placeholder={f.label}/></label>)}<button className="primary full">{editId ? 'Update' : 'Add'}</button></form><div className="card"><div className="listHead"><h3>Records</h3><input className="searchInput" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search..."/></div><DataTable columns={columns} rows={filtered} onEdit={edit} onDelete={del}/></div></div></section>;
}
