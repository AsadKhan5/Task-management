import { Search } from 'lucide-react'
import type { TaskStatusFilter } from '../../types/task.types'

interface TaskFiltersProps {
  filter: TaskStatusFilter
  query: string
  onFilterChange: (filter: TaskStatusFilter) => void
  onQueryChange: (query: string) => void
}

const filters: { value: TaskStatusFilter; label: string }[] = [
  { value: 'all', label: 'All tasks' },
  { value: 'active', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
]

export default function TaskFilters({ filter, query, onFilterChange, onQueryChange }: TaskFiltersProps) {
  return (
    <div className="task-toolbar">
      <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
        {filters.map((item) => (
          <button
            aria-selected={filter === item.value}
            className={`filter-tab${filter === item.value ? ' selected' : ''}`}
            key={item.value}
            onClick={() => onFilterChange(item.value)}
            role="tab"
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
      <label className="search-box">
        <Search size={16} aria-hidden="true" />
        <input aria-label="Search tasks" onChange={(event) => onQueryChange(event.target.value)} placeholder="Search tasks" value={query} />
        {query && <button aria-label="Clear search" onClick={() => onQueryChange('')} type="button">×</button>}
      </label>
    </div>
  )
}