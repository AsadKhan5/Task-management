import type { Task, TaskPriority, TaskStatsData, TaskStatusFilter } from '../types/task.types'

const priorities: TaskPriority[] = ['low', 'medium', 'high']

export function isTask(value: unknown): value is Task {
  if (!value || typeof value !== 'object') return false
  const task = value as Partial<Task>
  return typeof task.id === 'string'
    && typeof task.title === 'string'
    && typeof task.description === 'string'
    && typeof task.dueDate === 'string'
    && typeof task.createdAt === 'string'
    && typeof task.completed === 'boolean'
    && priorities.includes(task.priority as TaskPriority)
}

export function getTodayDate(): string {
  const date = new Date()
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  return localDate.toISOString().slice(0, 10)
}

export function createSampleTasks(): Task[] {
  const today = getTodayDate()
  const tomorrow = new Date(`${today}T12:00:00`)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const tomorrowDate = new Date(tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000).toISOString().slice(0, 10)

  return [
    { id: 'sample-1', title: 'Review the Q3 product brief', description: 'Leave final notes for the team before the planning sync.', priority: 'high', dueDate: today, completed: false, createdAt: new Date().toISOString() },
    { id: 'sample-2', title: 'Send updated project timeline', description: 'Share the revised milestones with everyone involved.', priority: 'medium', dueDate: today, completed: false, createdAt: new Date().toISOString() },
    { id: 'sample-3', title: 'Prepare design handoff', description: 'Collect the latest assets and implementation notes.', priority: 'low', dueDate: tomorrowDate, completed: false, createdAt: new Date().toISOString() },
    { id: 'sample-4', title: 'Clear the inbox', description: 'Archive old threads and reply to open questions.', priority: 'low', dueDate: today, completed: true, createdAt: new Date().toISOString() },
  ]
}

export function getTaskStats(tasks: Task[]): TaskStatsData {
  const today = getTodayDate()
  return tasks.reduce<TaskStatsData>((stats, task) => {
    stats.total += 1
    if (task.completed) stats.completed += 1
    else {
      stats.active += 1
      if (task.dueDate === today) stats.dueToday += 1
    }
    return stats
  }, { total: 0, active: 0, completed: 0, dueToday: 0 })
}

export function filterAndSortTasks(tasks: Task[], filter: TaskStatusFilter, query: string): Task[] {
  const normalizedQuery = query.trim().toLowerCase()

  return tasks
    .filter((task) => {
      if (filter === 'active' && task.completed) return false
      if (filter === 'completed' && !task.completed) return false
      return !normalizedQuery
        || task.title.toLowerCase().includes(normalizedQuery)
        || task.description.toLowerCase().includes(normalizedQuery)
    })
    .sort((first, second) => {
      if (first.completed !== second.completed) return Number(first.completed) - Number(second.completed)
      const priorityOrder: Record<TaskPriority, number> = { high: 0, medium: 1, low: 2 }
      return priorityOrder[first.priority] - priorityOrder[second.priority]
        || first.dueDate.localeCompare(second.dueDate)
    })
}

export function formatDueDate(value: string): string {
  if (!value) return 'No due date'
  const date = new Date(`${value}T12:00:00`)
  const today = getTodayDate()
  if (value === today) return 'Due today'

  const tomorrow = new Date(`${today}T12:00:00`)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const localTomorrow = new Date(tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  if (value === localTomorrow) return 'Due tomorrow'

  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(date)
}