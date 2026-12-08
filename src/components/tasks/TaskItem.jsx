import { Archive, ArchiveRestore, CalendarDays, Eye, Pencil, Trash2 } from 'lucide-react'
import { formatDueDate, isTaskOverdue, PRIORITY_META, STATUS_META } from '../../utils/taskUtils.js'
import StatusSelect from './StatusSelect.jsx'
import PrioritySelect from './PrioritySelect.jsx'
import TaskActionsMenu from './TaskActionsMenu.jsx'

export default function TaskItem({ task, view, mode = 'active', onView, onEdit, onStatusChange, onPriorityChange, onArchive, onRestore, onDelete }) {
  const overdue = isTaskOverdue(task)

  const actions = mode === 'active'
    ? [
      { key: 'view', label: 'View details', icon: Eye, onClick: () => onView(task) },
      { key: 'edit', label: 'Edit task', icon: Pencil, onClick: () => onEdit(task) },
      { key: 'archive', label: 'Archive', icon: Archive, onClick: () => onArchive(task.id) },
      { key: 'delete', label: 'Delete', icon: Trash2, onClick: () => onDelete(task.id), tone: 'danger' },
    ]
    : [
      { key: 'view', label: 'View details', icon: Eye, onClick: () => onView(task) },
      { key: 'restore', label: 'Restore task', icon: ArchiveRestore, onClick: () => onRestore(task.id) },
      { key: 'delete', label: 'Delete permanently', icon: Trash2, onClick: () => onDelete(task.id), tone: 'danger' },
    ]

  return (
    <article
      className={`task-row${task.status === 'completed' ? ' is-completed' : ''}${view === 'cards' ? ' task-card' : ''}`}
      onClick={() => onView(task)}
    >
      <div className="task-content">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <div className="task-details">
          <span className="category-badge">{task.category}</span>
          <span className={`due-date${overdue ? ' overdue' : ''}`}>
            <CalendarDays size={13} />
            {overdue ? `Overdue · ${formatDueDate(task.dueDate)}` : formatDueDate(task.dueDate)}
          </span>
          {mode === 'archived' && task.archivedAt && (
            <span className="due-date">Archived {formatDueDate(task.archivedAt.slice(0, 10))}</span>
          )}
        </div>
      </div>

      <div className="task-controls" onClick={(event) => event.stopPropagation()}>
        {mode === 'active'
          ? <StatusSelect onChange={(value) => onStatusChange(task.id, value)} status={task.status} />
          : <span className={`status-badge ${STATUS_META[task.status].className}`}>{STATUS_META[task.status].label}</span>}
        {mode === 'active'
          ? <PrioritySelect onChange={(value) => onPriorityChange(task.id, value)} priority={task.priority} />
          : <span className={`priority-badge ${PRIORITY_META[task.priority].className}`}>{PRIORITY_META[task.priority].label}</span>}
        <TaskActionsMenu actions={actions} label={`Actions for ${task.title}`} />
      </div>
    </article>
  )
}
