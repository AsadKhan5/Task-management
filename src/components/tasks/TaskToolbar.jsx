import { Search } from 'lucide-react'
import TaskViewToggle from './TaskViewToggle.jsx'

const SORT_OPTIONS = [
  { value: 'created-desc', label: 'Newest first' },
  { value: 'created-asc', label: 'Oldest first' },
  { value: 'due-asc', label: 'Due date (soonest)' },
  { value: 'due-desc', label: 'Due date (latest)' },
  { value: 'priority', label: 'Priority (highest)' },
]

const STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'All statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
]

const PRIORITY_FILTER_OPTIONS = [
  { value: 'all', label: 'All priorities' },
  { value: 'high', label: 'High priority' },
  { value: 'medium', label: 'Medium priority' },
  { value: 'low', label: 'Low priority' },
]

const DUE_FILTER_OPTIONS = [
  { value: 'all', label: 'Any due date' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'today', label: 'Due today' },
  { value: 'week', label: 'Due this week' },
  { value: 'no-date', label: 'No due date' },
]

export default function TaskToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  due,
  onDueChange,
  sortBy,
  onSortChange,
  view,
  onViewChange,
  resultCount,
}) {
  return (
    <div className="task-toolbar">
      <label className="search-box">
        <Search size={16} aria-hidden="true" />
        <input
          aria-label="Search tasks by title or description"
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search tasks..."
          type="search"
          value={search}
        />
      </label>

      <div className="toolbar-filters">
        {onStatusChange && (
          <select aria-label="Filter by status" className="filter-select" onChange={(event) => onStatusChange(event.target.value)} value={status}>
            {STATUS_FILTER_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        )}
        {onPriorityChange && (
          <select aria-label="Filter by priority" className="filter-select" onChange={(event) => onPriorityChange(event.target.value)} value={priority}>
            {PRIORITY_FILTER_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        )}
        {onDueChange && (
          <select aria-label="Filter by due date" className="filter-select" onChange={(event) => onDueChange(event.target.value)} value={due}>
            {DUE_FILTER_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        )}
        <select aria-label="Sort tasks" className="filter-select" onChange={(event) => onSortChange(event.target.value)} value={sortBy}>
          {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </div>

      <div className="toolbar-trailing">
        <span className="results-label">{resultCount} {resultCount === 1 ? 'task' : 'tasks'}</span>
        <TaskViewToggle onChange={onViewChange} view={view} />
      </div>
    </div>
  )
}
