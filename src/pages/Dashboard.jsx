import { AlertTriangle, CheckCircle2, Clock, ListTodo, Loader, Percent } from 'lucide-react'
import useTasks from '../hooks/useTasks.js'
import {
  getPriorityDistribution,
  getRecentActivity,
  getTaskStats,
  getUpcomingDeadlines,
  getWeeklyCompletionData,
} from '../utils/taskUtils.js'
import StatCard from '../components/dashboard/StatCard.jsx'
import WeeklyChart from '../components/dashboard/WeeklyChart.jsx'
import PriorityDistribution from '../components/dashboard/PriorityDistribution.jsx'
import RecentActivity from '../components/dashboard/RecentActivity.jsx'
import UpcomingDeadlines from '../components/dashboard/UpcomingDeadlines.jsx'

export default function Dashboard() {
  const { tasks } = useTasks()

  const stats = getTaskStats(tasks)
  const priorityData = getPriorityDistribution(tasks)
  const weeklyData = getWeeklyCompletionData(tasks)
  const recentActivity = getRecentActivity(tasks)
  const upcomingDeadlines = getUpcomingDeadlines(tasks)

  return (
    <>
      <section aria-label="Task statistics" className="stats-grid">
        <StatCard icon={ListTodo} label="Total tasks" tone="primary" value={stats.total} />
        <StatCard icon={Clock} label="Pending" tone="neutral" value={stats.pending} />
        <StatCard icon={Loader} label="In progress" tone="accent" value={stats.inProgress} />
        <StatCard icon={CheckCircle2} label="Completed" tone="success" value={stats.completed} />
        <StatCard icon={AlertTriangle} label="Overdue" tone="danger" value={stats.overdue} />
        <StatCard icon={Percent} label="Completion rate" tone="warning" value={`${stats.completionPercent}%`} />
      </section>

      <section className="dashboard-grid">
        <div className="panel panel-chart">
          <div className="panel-heading">
            <h2>Weekly completions</h2>
            <span className="panel-subtitle">Last 7 days</span>
          </div>
          <WeeklyChart data={weeklyData} />
        </div>

        <div className="panel">
          <div className="panel-heading">
            <h2>Priority distribution</h2>
            <span className="panel-subtitle">Active tasks</span>
          </div>
          <PriorityDistribution data={priorityData} />
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <h2>Recent activity</h2>
          </div>
          <RecentActivity items={recentActivity} />
        </div>

        <div className="panel">
          <div className="panel-heading">
            <h2>Upcoming deadlines</h2>
          </div>
          <UpcomingDeadlines items={upcomingDeadlines} />
        </div>
      </section>
    </>
  )
}
