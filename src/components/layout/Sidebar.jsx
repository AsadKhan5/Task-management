import { Archive, ChevronsLeft, ChevronsRight, LayoutDashboard, ListTodo, Moon, Settings, Sun } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/' },
  { label: 'All Tasks', icon: ListTodo, to: '/tasks' },
  { label: 'Archived Tasks', icon: Archive, to: '/archived' },
  { label: 'Settings', icon: Settings, to: '/settings' },
]

export default function Sidebar({ theme, onToggleTheme, isOpen, onClose, isCollapsed, onToggleCollapsed }) {
  const location = useLocation()

  return (
    <>
      {isOpen && <button aria-label="Close navigation" className="sidebar-backdrop" onClick={onClose} type="button" />}
      <aside className={`sidebar${isOpen ? ' sidebar-open' : ''}${isCollapsed ? ' sidebar-collapsed' : ''}`}>
        <div className="brand-row">
          <Link className="brand" onClick={onClose} to="/" aria-label="TaskFlow dashboard">
            <span className="brand-icon"><LayoutDashboard size={18} /></span>
            <span className="brand-text">TaskFlow<span className="brand-dot">.</span></span>
          </Link>
          <button
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="collapse-button"
            onClick={onToggleCollapsed}
            type="button"
          >
            {isCollapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
          </button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(({ label, icon: Icon, to }) => {
            const isActive = location.pathname === to
            return (
              <Link
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link${isActive ? ' active' : ''}`}
                key={to}
                onClick={onClose}
                title={isCollapsed ? label : undefined}
                to={to}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span className="nav-label">{label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="theme-toggle" onClick={onToggleTheme} title={isCollapsed ? 'Toggle theme' : undefined} type="button">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            <span className="nav-label">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
          </button>
          <div className="profile-row">
            <span className="avatar">T</span>
            <span className="profile-copy nav-label"><strong>My workspace</strong><small>Personal account</small></span>
          </div>
        </div>
      </aside>
    </>
  )
}
