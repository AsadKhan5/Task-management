import { formatDueDate } from '../../utils/taskUtils.js'

export default function UpcomingDeadlines({ items }) {
  if (items.length === 0) {
    return <p className="panel-empty-note">Nothing due soon. Enjoy the breathing room.</p>
  }

  return (
    <ul className="deadline-list">
      {items.map((task) => (
        <li className="deadline-item" key={task.id}>
          <span className={`priority-dot priority-dot-${task.priority}`} />
          <span className="deadline-title">{task.title}</span>
          <span className="deadline-date">{formatDueDate(task.dueDate)}</span>
        </li>
      ))}
    </ul>
  )
}
