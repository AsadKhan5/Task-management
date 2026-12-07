import { ClipboardCheck, Plus } from 'lucide-react'
import TaskItem from './TaskItem.jsx'

export default function TaskList({ tasks, hasTasks, searchText, onToggle, onEdit, onDelete, onAddTask, onClearSearch, view }) {
  if (tasks.length === 0) {
    const hasSearch = searchText.trim().length > 0

    return (
      <div className="empty-state">
        <span className="empty-icon"><ClipboardCheck size={24} /></span>
        <h3>{hasSearch ? 'No matching tasks' : hasTasks ? 'Nothing in this view' : 'Your task list is clear'}</h3>
        <p>{hasSearch ? 'Try another title or clear your search.' : hasTasks ? 'Choose another filter to see more tasks.' : 'Add your first task and make a little progress.'}</p>
        {hasSearch
          ? <button className="button button-secondary" onClick={onClearSearch} type="button">Clear search</button>
          : !hasTasks && <button className="button button-primary" onClick={onAddTask} type="button"><Plus size={16} />Add your first task</button>}
      </div>
    )
  }

  return (
    <div className={`task-list${view === 'cards' ? ' card-view' : ''}`}>
      {tasks.map((task) => (
        <TaskItem key={task.id} onDelete={onDelete} onEdit={onEdit} onToggle={onToggle} task={task} view={view} />
      ))}
    </div>
  )
}