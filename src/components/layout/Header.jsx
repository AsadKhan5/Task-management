import { Menu, Plus, X } from 'lucide-react'

export default function Header({ breadcrumb, title, subtitle, showAddTask, onAddTask, onToggleSidebar, sidebarOpen }) {
  return (
    <header className="main-header">
      <div className="header-copy">
        <div className="breadcrumb">{breadcrumb}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <button
        aria-expanded={sidebarOpen}
        aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
        className="mobile-menu-button"
        onClick={onToggleSidebar}
        type="button"
      >
        {sidebarOpen ? <X size={19} /> : <Menu size={19} />}
      </button>

      {showAddTask && (
        <div className="header-tools">
          <button className="button button-primary" onClick={onAddTask} type="button">
            <Plus size={17} />
            <span>Add task</span>
          </button>
        </div>
      )}
    </header>
  )
}
