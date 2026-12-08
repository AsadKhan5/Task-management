import { formatRelativeTime } from '../../utils/taskUtils.js'

const ACTION_COPY = {
  created: 'was created',
  completed: 'was completed',
  archived: 'was archived',
  updated: 'was updated',
}

export default function RecentActivity({ items }) {
  if (items.length === 0) {
    return <p className="panel-empty-note">No activity yet. Create a task to get started.</p>
  }

  return (
    <ul className="activity-list">
      {items.map((item) => (
        <li className="activity-item" key={`${item.id}-${item.timestamp}`}>
          <span className={`activity-dot activity-${item.action}`} />
          <span className="activity-text"><strong>{item.title}</strong> {ACTION_COPY[item.action]}</span>
          <span className="activity-time">{formatRelativeTime(item.timestamp)}</span>
        </li>
      ))}
    </ul>
  )
}
