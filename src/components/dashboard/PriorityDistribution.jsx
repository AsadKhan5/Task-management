import { PRIORITY_META } from '../../utils/taskUtils.js'

export default function PriorityDistribution({ data }) {
  const hasTasks = data.some((entry) => entry.count > 0)

  if (!hasTasks) {
    return <p className="panel-empty-note">No active tasks yet. Add a task to see its priority breakdown.</p>
  }

  return (
    <div className="priority-distribution">
      {data.map(({ priority, count, percent }) => (
        <div className="priority-row" key={priority}>
          <div className="priority-row-head">
            <span className={`priority-dot priority-dot-${priority}`} />
            <span className="priority-row-label">{PRIORITY_META[priority].label}</span>
            <span className="priority-row-count">{count}</span>
          </div>
          <div className="priority-bar-track">
            <div className={`priority-bar-fill priority-bar-${priority}`} style={{ width: `${percent}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}
