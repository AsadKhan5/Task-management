import { STATUS_META, TASK_STATUSES } from '../../utils/taskUtils.js'

export default function StatusSelect({ status, onChange, size = 'md' }) {
  return (
    <select
      aria-label="Task status"
      className={`status-select ${STATUS_META[status].className} select-${size}`}
      onChange={(event) => onChange(event.target.value)}
      onClick={(event) => event.stopPropagation()}
      value={status}
    >
      {TASK_STATUSES.map((option) => (
        <option key={option} value={option}>{STATUS_META[option].label}</option>
      ))}
    </select>
  )
}
