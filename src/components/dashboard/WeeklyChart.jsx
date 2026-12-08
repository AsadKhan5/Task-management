export default function WeeklyChart({ data }) {
  const max = Math.max(1, ...data.map((day) => day.count))
  const total = data.reduce((sum, day) => sum + day.count, 0)

  return (
    <div className="chart-card">
      <div className="chart-bars">
        {data.map((day) => (
          <div className="chart-bar-wrap" key={day.date}>
            <span className="chart-bar-count">{day.count > 0 ? day.count : ''}</span>
            <div className="chart-bar-track">
              <div className="chart-bar" style={{ height: `${Math.max(4, (day.count / max) * 100)}%` }} />
            </div>
            <span className="chart-bar-label">{day.label}</span>
          </div>
        ))}
      </div>
      <p className="chart-footnote">{total} task{total === 1 ? '' : 's'} completed in the last 7 days</p>
    </div>
  )
}
