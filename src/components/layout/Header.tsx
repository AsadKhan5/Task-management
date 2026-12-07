import { Plus } from 'lucide-react'

interface HeaderProps {
  onAddTask: () => void
}

export default function Header({ onAddTask }: HeaderProps) {
  const today = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())

  return (
    <header className="topbar">
      <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>My day</strong></div>
      <div className="topbar-actions">
        <span className="today-label">{today}</span>
        <button className="button button-primary add-task-button" type="button" onClick={onAddTask}>
          <Plus size={17} /> <span>New task</span>
        </button>
      </div>
    </header>
  )
}