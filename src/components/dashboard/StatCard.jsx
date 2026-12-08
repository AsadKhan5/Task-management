export default function StatCard({ label, value, icon: Icon, tone }) {
  return (
    <article className={`stat-card stat-${tone}`}>
      <span className="stat-icon"><Icon size={19} /></span>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
    </article>
  )
}
