import { Check, Circle, ListTodo, Percent } from 'lucide-react'

export default function TaskStats({ stats }) {
  const items = [
    { label: 'Total tasks', value: stats.total, icon: ListTodo, color: 'violet' },
    { label: 'Active tasks', value: stats.active, icon: Circle, color: 'blue' },
    { label: 'Completed', value: stats.completed, icon: Check, color: 'green' },
    { label: 'Completion', value: `${stats.completionPercent}%`, icon: Percent, color: 'orange' },
  ]

  return (
    <section aria-label="Task statistics" className="stats-grid">
      {items.map(({ label, value, icon: Icon, color }) => (
        <article className="stat-card" key={label}>
          <span className={`stat-icon ${color}`}><Icon size={18} /></span>
          <span className="stat-label">{label}</span>
          <strong className="stat-value">{value}</strong>
        </article>
      ))}
    </section>
  )
}