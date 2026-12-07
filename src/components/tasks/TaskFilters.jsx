const FILTERS = [
  { id: 'all', label: 'All tasks' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
]

export default function TaskFilters({ filter, onFilterChange }) {
  return (
    <div className="filter-tabs" aria-label="Filter tasks" role="tablist">
      {FILTERS.map(({ id, label }) => (
        <button
          aria-selected={filter === id}
          className={`filter-tab${filter === id ? ' selected' : ''}`}
          key={id}
          onClick={() => onFilterChange(id)}
          role="tab"
          type="button"
        >
          {label}
        </button>
      ))}
    </div>
  )
}