import { PRIORITY_META, TASK_PRIORITIES } from '../../utils/taskUtils.js'

export default function PrioritySelect({ priority, onChange, size = 'md' }) {
  return (
    <select
      aria-label="Task priority"
      className={`priority-select ${PRIORITY_META[priority].className} select-${size}`}
      onChange={(event) => onChange(event.target.value)}
      onClick={(event) => event.stopPropagation()}
      value={priority}
    >
      {TASK_PRIORITIES.map((option) => (
        <option key={option} value={option}>{PRIORITY_META[option].label}</option>
      ))}
    </select>
  )
}
