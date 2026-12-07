import { CalendarDays, Pencil, Trash2 } from 'lucide-react'
import { formatDueDate, isTaskOverdue } from '../../utils/taskUtils.js'

export default function TaskItem({ task, onToggle, onEdit, onDelete, view }) {
  const overdue = isTaskOverdue(task)

  return (
    <article className={`task-row${task.completed ? ' is-completed' : ''}${view === 'cards' ? ' task-card' : ''}`}>
      <label className="task-checkbox-wrap">
        <input
          aria-label={`${task.completed ? 'Reopen' : 'Complete'} ${task.title}`}
          checked={task.completed}
          className="task-checkbox"
          onChange={() => onToggle(task.id)}
          type="checkbox"
        />
        <span className="custom-checkbox" />
      </label>

      <div className="task-content">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <div className="task-details">
          <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
          <span className="category-badge">{task.category}</span>
          <span className="task-status">{task.completed ? 'Completed' : 'Active'}</span>
          <span className={`due-date${overdue ? ' overdue' : ''}`}>
            <CalendarDays size={14} />
            {overdue ? `Overdue · ${formatDueDate(task.dueDate)}` : formatDueDate(task.dueDate)}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button aria-label={`Edit ${task.title}`} className="icon-button" onClick={() => onEdit(task)} type="button">
          <Pencil size={16} />
        </button>
        <button aria-label={`Delete ${task.title}`} className="icon-button delete-button" onClick={() => onDelete(task.id)} type="button">
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  )
}