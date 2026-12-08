import { useState } from 'react'
import { X } from 'lucide-react'
import { isValidDate, STATUS_META, TASK_CATEGORIES, TASK_PRIORITIES, TASK_STATUSES } from '../../utils/taskUtils.js'

export default function TaskForm({ task, onSave, onClose }) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [priority, setPriority] = useState(task?.priority ?? 'medium')
  const [category, setCategory] = useState(task?.category ?? 'Work')
  const [status, setStatus] = useState(task?.status ?? 'pending')
  const [dueDate, setDueDate] = useState(task?.dueDate ?? '')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const cleanTitle = title.trim()
    if (!cleanTitle) {
      setError('Enter a task title before saving.')
      return
    }
    if (dueDate && !isValidDate(dueDate)) {
      setError('Choose a valid due date or leave the field empty.')
      return
    }

    onSave({
      title: cleanTitle,
      description: description.trim(),
      priority,
      category,
      status,
      dueDate,
    })
  }

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section aria-labelledby="task-form-title" aria-modal="true" className="task-dialog" role="dialog">
        <div className="dialog-heading">
          <div>
            <span className="eyebrow">TASK DETAILS</span>
            <h2 id="task-form-title">{task ? 'Edit task' : 'Add a task'}</h2>
          </div>
          <button aria-label="Close dialog" className="icon-button" onClick={onClose} type="button">
            <X size={18} />
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="task-title">Title</label>
          <input
            autoFocus
            id="task-title"
            maxLength={120}
            onChange={(event) => {
              setTitle(event.target.value)
              if (error) setError('')
            }}
            placeholder="What needs to get done?"
            value={title}
          />

          <label className="field-label" htmlFor="task-description">Description <span>Optional</span></label>
          <textarea
            id="task-description"
            maxLength={500}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Add a few helpful details"
            rows={3}
            value={description}
          />

          <div className="form-grid">
            <div className="form-field">
              <label className="field-label" htmlFor="task-status">Status</label>
              <select id="task-status" onChange={(event) => setStatus(event.target.value)} value={status}>
                {TASK_STATUSES.map((option) => <option key={option} value={option}>{STATUS_META[option].label}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label className="field-label" htmlFor="task-priority">Priority</label>
              <select id="task-priority" onChange={(event) => setPriority(event.target.value)} value={priority}>
                {TASK_PRIORITIES.map((option) => <option key={option} value={option}>{option[0].toUpperCase() + option.slice(1)}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label className="field-label" htmlFor="task-category">Category</label>
              <select id="task-category" onChange={(event) => setCategory(event.target.value)} value={category}>
                {TASK_CATEGORIES.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </div>
            <div className="form-field form-field-wide">
              <label className="field-label" htmlFor="task-due-date">Due date <span>Optional</span></label>
              <input id="task-due-date" onChange={(event) => setDueDate(event.target.value)} type="date" value={dueDate} />
            </div>
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="form-actions">
            <button className="button button-secondary" onClick={onClose} type="button">Cancel</button>
            <button className="button button-primary" type="submit">{task ? 'Save changes' : 'Create task'}</button>
          </div>
        </form>
      </section>
    </div>
  )
}
