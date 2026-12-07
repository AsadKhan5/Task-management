import { ClipboardCheck, Plus } from 'lucide-react'
import type { Task } from '../../types/task.types'
import TaskItem from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onAddTask: () => void
}

export default function TaskList({ tasks, onToggle, onEdit, onDelete, onAddTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><ClipboardCheck size={23} /></div>
        <h3>Nothing on this list</h3>
        <p>Try a different filter, or add a task to get moving.</p>
        <button className="button button-subtle" onClick={onAddTask} type="button"><Plus size={16} />Create a task</button>
      </div>
    )
  }

  return (
    <div className="task-list">
      {tasks.map((task) => <TaskItem key={task.id} onDelete={onDelete} onEdit={onEdit} onToggle={onToggle} task={task} />)}
    </div>
  )
}