import { Archive, ArchiveRestore, CalendarDays, Pencil, Trash2, X } from 'lucide-react'
import { formatDueDate, isTaskOverdue, PRIORITY_META, STATUS_META } from '../../utils/taskUtils.js'
import StatusSelect from './StatusSelect.jsx'
import PrioritySelect from './PrioritySelect.jsx'

export default function TaskDetailModal({ task, mode = 'active', onClose, onEdit, onStatusChange, onPriorityChange, onArchive, onRestore, onDelete }) {
  const overdue = isTaskOverdue(task)

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section aria-labelledby="task-detail-title" aria-modal="true" className="task-dialog task-detail-dialog" role="dialog">
        <div className="dialog-heading">
          <div>
            <span className="eyebrow">TASK DETAILS</span>
            <h2 id="task-detail-title">{task.title}</h2>
          </div>
          <button aria-label="Close dialog" className="icon-button" onClick={onClose} type="button">
            <X size={18} />
          </button>
        </div>

        <div className="task-detail-body">
          <p className={`task-detail-description${task.description ? '' : ' muted'}`}>
            {task.description || 'No description provided.'}
          </p>

          <div className="task-detail-grid">
            <div className="task-detail-field">
              <span className="field-label">Status</span>
              {mode === 'active'
                ? <StatusSelect onChange={(value) => onStatusChange(task.id, value)} size="lg" status={task.status} />
                : <span className={`status-badge ${STATUS_META[task.status].className}`}>{STATUS_META[task.status].label}</span>}
            </div>
            <div className="task-detail-field">
              <span className="field-label">Priority</span>
              {mode === 'active'
                ? <PrioritySelect onChange={(value) => onPriorityChange(task.id, value)} priority={task.priority} size="lg" />
                : <span className={`priority-badge ${PRIORITY_META[task.priority].className}`}>{PRIORITY_META[task.priority].label}</span>}
            </div>
            <div className="task-detail-field">
              <span className="field-label">Category</span>
              <span className="category-badge">{task.category}</span>
            </div>
            <div className="task-detail-field">
              <span className="field-label">Due date</span>
              <span className={`due-date${overdue ? ' overdue' : ''}`}>
                <CalendarDays size={14} />
                {overdue ? `Overdue · ${formatDueDate(task.dueDate)}` : formatDueDate(task.dueDate)}
              </span>
            </div>
          </div>

          <div className="task-detail-timestamps">
            <span>Created {formatDueDate(task.createdAt.slice(0, 10))}</span>
            {task.completedAt && <span>Completed {formatDueDate(task.completedAt.slice(0, 10))}</span>}
            {task.archivedAt && <span>Archived {formatDueDate(task.archivedAt.slice(0, 10))}</span>}
          </div>
        </div>

        <div className="form-actions task-detail-actions">
          {mode === 'active' ? (
            <>
              <button className="button button-secondary" onClick={() => onArchive(task.id)} type="button"><Archive size={15} />Archive</button>
              <button className="button button-danger" onClick={() => onDelete(task.id)} type="button"><Trash2 size={15} />Delete</button>
              <button className="button button-primary" onClick={() => onEdit(task)} type="button"><Pencil size={15} />Edit task</button>
            </>
          ) : (
            <>
              <button className="button button-danger" onClick={() => onDelete(task.id)} type="button"><Trash2 size={15} />Delete permanently</button>
              <button className="button button-primary" onClick={() => onRestore(task.id)} type="button"><ArchiveRestore size={15} />Restore task</button>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
