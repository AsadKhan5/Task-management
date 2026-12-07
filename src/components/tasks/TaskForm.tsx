import { useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import type { Task, TaskInput, TaskPriority } from '../../types/task.types'
import { getTodayDate } from '../../utils/task.utils'

interface TaskFormProps {
  task: Task | null
  onSubmit: (input: TaskInput) => void
  onClose: () => void
}

export default function TaskForm({ task, onSubmit, onClose }: TaskFormProps) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? 'medium')
  const [dueDate, setDueDate] = useState(task?.dueDate ?? getTodayDate())

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalizedTitle = title.trim()
    if (!normalizedTitle) return
    onSubmit({ title: normalizedTitle, description: description.trim(), priority, dueDate })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section aria-labelledby="task-form-title" aria-modal="true" className="task-modal" role="dialog">
        <div className="modal-heading">
          <div><span className="eyebrow">YOUR WORKSPACE</span><h2 id="task-form-title">{task ? 'Edit task' : 'Create a task'}</h2></div>
          <button aria-label="Close dialog" className="icon-button modal-close" onClick={onClose} type="button"><X size={18} /></button>
        </div>
        <form className="task-form" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="task-title">Task name</label>
          <input autoFocus id="task-title" maxLength={100} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to get done?" required value={title} />

          <label className="field-label" htmlFor="task-description">Description <span>Optional</span></label>
          <textarea id="task-description" maxLength={300} onChange={(event) => setDescription(event.target.value)} placeholder="Add a little more detail" rows={3} value={description} />

          <div className="form-two-col">
            <div className="form-field">
              <label className="field-label" htmlFor="task-priority">Priority</label>
              <select id="task-priority" onChange={(event) => setPriority(event.target.value as TaskPriority)} value={priority}>
                <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
              </select>
            </div>
            <div className="form-field">
              <label className="field-label" htmlFor="task-due-date">Due date</label>
              <input id="task-due-date" onChange={(event) => setDueDate(event.target.value)} type="date" value={dueDate} />
            </div>
          </div>

          <div className="form-actions">
            <button className="button button-quiet" onClick={onClose} type="button">Cancel</button>
            <button className="button button-primary" type="submit">{task ? 'Save changes' : 'Add task'}</button>
          </div>
        </form>
      </section>
    </div>
  )
}