import { Icon } from './Icons.jsx';
export default function Header({ setOpen, search, setSearch }) {
  return <header className="topbar">
    <button className="mobileMenu" onClick={()=>setOpen(true)}><Icon name="menu" /></button>
    <div className="searchBox"><Icon name="search" size={22}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search......./" /></div>
    <div className="userBox"><button className="bell"><Icon name="bell" /></button><img alt="teacher" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face"/><div><b>Sarah Johnson</b><span>Teacher</span></div></div>
  </header>
}
