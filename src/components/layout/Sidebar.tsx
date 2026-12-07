import { CheckCircle2, CircleCheck, LayoutDashboard, ListTodo } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/tasks', label: 'My tasks', icon: ListTodo, end: false },
  { to: '/completed', label: 'Completed', icon: CircleCheck, end: false },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand" aria-label="Daybook home">
        <span className="brand-mark"><CheckCircle2 size={21} strokeWidth={2.3} /></span>
        <span>daybook<span className="brand-period">.</span></span>
      </NavLink>

      <div className="sidebar-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <Icon size={18} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-note">
          <span className="note-spark">✳</span>
          <p>Small steps add up.</p>
          <span>Keep your day moving.</span>
        </div>
        <div className="profile-row">
          <div className="avatar">Y</div>
          <div className="profile-copy"><strong>Your workspace</strong><span>Personal plan</span></div>
          <span className="online-dot" aria-label="Online" />
        </div>
      </div>
    </aside>
  )
}