import { useState } from 'react';
import { defaultStudents, defaultTeachers } from '../data/defaultData.js';
import { Icon } from '../components/Icons.jsx';
export default function SimplePage({ title, type='students', search='' }){
 const base = type==='teachers'?defaultTeachers:defaultStudents;
 const [rows,setRows]=useState(base); const [form,setForm]=useState({name:'',grade:'',phone:''});
 const filtered=rows.filter(r=>JSON.stringify(r).toLowerCase().includes(search.toLowerCase()));
 const add=()=>{ if(!form.name.trim()) return alert('Enter name'); setRows([...rows,{id:Date.now(),...form,status:'Active'}]); setForm({name:'',grade:'',phone:''}); };
 const del=id=>setRows(rows.filter(r=>r.id!==id));
 return <div className="page"><div className="pageTitle"><h1>{title}</h1><p>Manage {title.toLowerCase()} records with search, add and delete functionality.</p></div><div className="crudGrid"><div className="formCard card"><h2>Add {title}</h2><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name"/><input value={form.grade} onChange={e=>setForm({...form,grade:e.target.value})} placeholder={type==='teachers'?'Subject':'Grade / Class'}/><input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Phone"/><button onClick={add} className="blueBtn"><Icon name="plus"/> Add</button></div><div className="tableCard card"><h2>{title} List</h2><div className="tableWrap"><table><thead><tr><th>Name</th><th>{type==='teachers'?'Subject':'Class'}</th><th>Phone</th><th>Status</th><th>Action</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td>{r.name}</td><td>{r.grade||r.subject}</td><td>{r.phone}</td><td><span className="badge">{r.status||'Active'}</span></td><td><button onClick={()=>del(r.id)} className="miniReject">Delete</button></td></tr>)}</tbody></table></div></div></div></div>
}
