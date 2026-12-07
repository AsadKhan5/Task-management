import { CheckCircle2, CircleCheck, LayoutDashboard, ListTodo, Moon, Sun } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'all', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'all', label: 'All tasks', icon: ListTodo },
  { id: 'active', label: 'Active tasks', icon: CircleCheck },
  { id: 'completed', label: 'Completed tasks', icon: CheckCircle2 },
]

export default function Sidebar({ filter, onFilterChange, theme, onToggleTheme }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="/" aria-label="TaskFlow dashboard">
        <span className="brand-icon"><CheckCircle2 size={20} /></span>
        <span>TaskFlow<span className="brand-dot">.</span></span>
      </a>

      <div className="sidebar-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Task views">
        {NAV_ITEMS.map(({ id, label, icon: Icon }, index) => {
          const isActive = index < 2 ? filter === 'all' : filter === id

          return (
            <button
              aria-current={isActive ? 'page' : undefined}
              className={`nav-link${isActive ? ' active' : ''}`}
              key={`${label}-${index}`}
              onClick={() => onFilterChange(id)}
              type="button"
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </button>
          )
        })}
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
  )
}