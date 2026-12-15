import { LifeBuoy, LogOut, ShieldCheck } from 'lucide-react'
import { useAuth } from '../auth'

export default function Layout({ children, support = false }) {
  const { user, logout } = useAuth()
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><LifeBuoy size={22}/></span><span>Resolve<span className="brand-dot">.</span></span></div>
      <div className="side-label">WORKSPACE</div>
      <div className="nav-item active"><ShieldCheck size={18}/>{support ? 'Support console' : 'My complaints'}</div>
      <div className="sidebar-bottom"><div className="avatar">{user?.name?.slice(0,1)?.toUpperCase()}</div><div className="profile"><b>{user?.name}</b><small>{user?.role}</small></div><button className="icon-btn" title="Log out" onClick={logout}><LogOut size={18}/></button></div>
    </aside>
    <main className="main-area"><header className="topbar"><div><span className="eyebrow">COMPLAINT MANAGEMENT</span><div className="top-title">{support ? 'Support workspace' : 'Your workspace'}</div></div><div className="top-user"><span className="status-dot"/>{user?.email}</div></header><div className="page-content">{children}</div></main>
  </div>
}
