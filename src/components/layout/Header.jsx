import { Menu, Plus, Search, X } from 'lucide-react'

export default function Header({ searchText, onSearchChange, onAddTask, onToggleSidebar, sidebarOpen }) {
  const currentDate = new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(new Date())

  return (
    <header className="main-header">
      <div className="header-copy">
        <div className="breadcrumb">Workspace <span>/</span> Dashboard</div>
        <h1>Task manager</h1>
        <p>Keep your priorities clear and make progress every day.</p>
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

      <div className="header-tools">
        <label className="search-box">
          <Search size={17} aria-hidden="true" />
          <input
            aria-label="Search tasks by title"
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search tasks"
            type="search"
            value={searchText}
          />
        </label>
        <span className="current-date">{currentDate}</span>
        <button className="button button-primary" onClick={onAddTask} type="button">
          <Plus size={17} />
          <span>Add task</span>
        </button>
      </div>
    </header>
  )
}