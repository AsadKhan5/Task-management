import { CalendarDays, Pencil, Trash2 } from 'lucide-react'
import type { Task } from '../../types/task.types'
import { formatDueDate } from '../../utils/task.utils'

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  return (
    <article className={`task-row${task.completed ? ' is-completed' : ''}`}>
      <label className="task-check-wrap">
        <input
          aria-label={`${task.completed ? 'Reopen' : 'Complete'} ${task.title}`}
          checked={task.completed}
          className="task-checkbox"
          onChange={() => onToggle(task.id)}
          type="checkbox"
        />
        <span className="custom-check" />
      </label>
      <div className="task-main">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
      </div>
      <div className="task-meta">
        <span className={`priority-badge priority-${task.priority}`}><span />{task.priority}</span>
        <span className="due-date"><CalendarDays size={14} />{formatDueDate(task.dueDate)}</span>
      </div>
      <div className="task-actions">
        <button aria-label={`Edit ${task.title}`} className="icon-button" onClick={() => onEdit(task)} type="button"><Pencil size={15} /></button>
        <button aria-label={`Delete ${task.title}`} className="icon-button delete-action" onClick={() => onDelete(task.id)} type="button"><Trash2 size={15} /></button>
      </div>
    </article>
  )
}