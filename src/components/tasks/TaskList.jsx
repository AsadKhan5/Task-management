import { ClipboardCheck, Plus, Search } from 'lucide-react'
import TaskItem from './TaskItem.jsx'
import EmptyState from '../common/EmptyState.jsx'

export default function TaskList({
  tasks,
  hasTasks,
  searchText,
  onClearSearch,
  onAddTask,
  view,
  mode = 'active',
  emptyTitle,
  emptyDescription,
  emptyIcon,
  isLoading,
  ...taskHandlers
}) {
  if (isLoading) {
    return (
      <div className={`task-list${view === 'cards' ? ' card-view' : ''}`}>
        {Array.from({ length: view === 'cards' ? 6 : 4 }).map((_, index) => (
          <div className={`skeleton-row${view === 'cards' ? ' skeleton-card' : ''}`} key={index} />
        ))}
      </div>
    )
  }

  if (tasks.length === 0) {
    const hasSearch = searchText && searchText.trim().length > 0

    if (hasSearch) {
      return (
        <EmptyState
          action={<button className="button button-secondary" onClick={onClearSearch} type="button">Clear search</button>}
          description="Try another keyword or clear your search and filters."
          icon={<Search size={22} />}
          title="No matching tasks"
        />
      )
    }

    if (hasTasks) {
      return (
        <EmptyState
          description="Choose another filter to see more tasks."
          icon={emptyIcon ?? <ClipboardCheck size={22} />}
          title="Nothing in this view"
        />
      )
    }

    return (
      <EmptyState
        action={onAddTask && <button className="button button-primary" onClick={onAddTask} type="button"><Plus size={16} />Add your first task</button>}
        description={emptyDescription ?? 'Add your first task and make a little progress.'}
        icon={emptyIcon ?? <ClipboardCheck size={22} />}
        title={emptyTitle ?? 'Your task list is clear'}
      />
    )
  }

  return (
    <div className={`task-list${view === 'cards' ? ' card-view' : ''}`}>
      {tasks.map((task) => (
        <TaskItem key={task.id} mode={mode} task={task} view={view} {...taskHandlers} />
      ))}
    </div>
  )
}
