import { Check, Circle, Clock3, ListTodo } from 'lucide-react'
import type { TaskStatsData } from '../../types/task.types'

interface TaskStatsProps {
  stats: TaskStatsData
}

export default function TaskStats({ stats }: TaskStatsProps) {
  const items = [
    { label: 'Total tasks', value: stats.total, icon: ListTodo, tone: 'sage' },
    { label: 'In progress', value: stats.active, icon: Circle, tone: 'amber' },
    { label: 'Completed', value: stats.completed, icon: Check, tone: 'green' },
    { label: 'Due today', value: stats.dueToday, icon: Clock3, tone: 'coral' },
  ]

  return (
    <section className="stats-grid" aria-label="Task summary">
      {items.map(({ label, value, icon: Icon, tone }) => (
        <div className="stat-item" key={label}>
          <div className={`stat-icon ${tone}`}><Icon size={17} strokeWidth={1.9} /></div>
          <div className="stat-copy"><span>{label}</span><strong>{value}</strong></div>
        </div>
      ))}
    </section>
  )
}