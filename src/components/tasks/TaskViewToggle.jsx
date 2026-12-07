import { Grid2X2, List } from 'lucide-react'

const VIEWS = [
  { id: 'list', label: 'List view', icon: List },
  { id: 'cards', label: 'Card view', icon: Grid2X2 },
]

export default function TaskViewToggle({ view, onChange }) {
  return (
    <div aria-label="Task layout" className="view-toggle" role="group">
      {VIEWS.map(({ id, label, icon: Icon }) => (
        <button
          aria-label={label}
          aria-pressed={view === id}
          className={`view-button${view === id ? ' selected' : ''}`}
          key={id}
          onClick={() => onChange(id)}
          title={label}
          type="button"
        >
          <Icon size={16} />
        </button>
      ))}
    </div>
  )
}