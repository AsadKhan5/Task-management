import { CheckCircle2, CircleCheck, LayoutDashboard, ListTodo, Moon, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, to: '/' },
  { id: 'all', label: 'All tasks', icon: ListTodo, to: '/?filter=all' },
  { id: 'active', label: 'Active tasks', icon: CircleCheck, to: '/?filter=active' },
  { id: 'completed', label: 'Completed tasks', icon: CheckCircle2, to: '/?filter=completed' },
]

export default function Sidebar({ filter, onFilterChange, theme, onToggleTheme, isOpen, onClose }) {
  return (
    <>
      {isOpen && <button aria-label="Close navigation" className="sidebar-backdrop" onClick={onClose} type="button" />}
      <aside className={`sidebar${isOpen ? ' sidebar-open' : ''}`}>
        <Link className="brand" onClick={onClose} to="/" aria-label="TaskFlow dashboard">
          <span className="brand-icon"><CheckCircle2 size={20} /></span>
          <span>TaskFlow<span className="brand-dot">.</span></span>
        </Link>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Task views">
          {NAV_ITEMS.map(({ id, label, icon: Icon, to }) => (
            <Link
              aria-current={filter === id ? 'page' : undefined}
              className={`nav-link${filter === id ? ' active' : ''}`}
              key={id}
              onClick={() => {
                onFilterChange(id)
                onClose()
              }}
              to={to}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="theme-toggle" onClick={onToggleTheme} type="button">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
          </button>
          <div className="profile-row">
            <span className="avatar">T</span>
            <span className="profile-copy"><strong>My workspace</strong><small>Personal account</small></span>
          </div>
        </div>
      </aside>
    </>
  )
}