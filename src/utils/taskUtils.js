export const TASK_CATEGORIES = ['Work', 'Personal', 'Study', 'Other']
export const TASK_PRIORITIES = ['low', 'medium', 'high']
export const TASK_STATUSES = ['pending', 'in-progress', 'completed']

export const STATUS_META = {
  pending: { label: 'Pending', className: 'status-pending' },
  'in-progress': { label: 'In Progress', className: 'status-in-progress' },
  completed: { label: 'Completed', className: 'status-completed' },
}

export const PRIORITY_META = {
  low: { label: 'Low', className: 'priority-low' },
  medium: { label: 'Medium', className: 'priority-medium' },
  high: { label: 'High', className: 'priority-high' },
}

export function createTaskId() {
  return window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false

  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return date.getUTCFullYear() === year
    && date.getUTCMonth() === month - 1
    && date.getUTCDate() === day
}

export function normalizeTask(value) {
  if (!value || typeof value !== 'object') return null
  if (typeof value.id !== 'string' || typeof value.title !== 'string') return null

  const title = value.title.trim()
  if (!title) return null

  const createdAt = typeof value.createdAt === 'string' ? value.createdAt : new Date().toISOString()
  const legacyCompleted = value.completed === true
  const status = TASK_STATUSES.includes(value.status) ? value.status : (legacyCompleted ? 'completed' : 'pending')

  return {
    id: value.id,
    title,
    description: typeof value.description === 'string' ? value.description : '',
    priority: TASK_PRIORITIES.includes(value.priority) ? value.priority : 'medium',
    category: TASK_CATEGORIES.includes(value.category) ? value.category : 'Other',
    dueDate: typeof value.dueDate === 'string' && isValidDate(value.dueDate) ? value.dueDate : '',
    status,
    isArchived: value.isArchived === true,
    archivedAt: typeof value.archivedAt === 'string' ? value.archivedAt : null,
    createdAt,
    updatedAt: typeof value.updatedAt === 'string' ? value.updatedAt : createdAt,
    completedAt: typeof value.completedAt === 'string' ? value.completedAt : (status === 'completed' ? createdAt : null),
  }
}

export function getTodayDate() {
  const now = new Date()
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return localDate.toISOString().slice(0, 10)
}

export function addDaysToDate(value, days) {
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

export function isTaskOverdue(task) {
  if (task.isArchived || task.status === 'completed' || !task.dueDate) return false
  return task.dueDate < getTodayDate()
}

export function getTaskStats(tasks) {
  const activeTasks = tasks.filter((task) => !task.isArchived)
  const total = activeTasks.length
  const completed = activeTasks.filter((task) => task.status === 'completed').length
  const inProgress = activeTasks.filter((task) => task.status === 'in-progress').length
  const pending = activeTasks.filter((task) => task.status === 'pending').length
  const overdue = activeTasks.filter((task) => isTaskOverdue(task)).length

  return {
    total,
    completed,
    inProgress,
    pending,
    overdue,
    completionPercent: total === 0 ? 0 : Math.round((completed / total) * 100),
  }
}

export function getPriorityDistribution(tasks) {
  const activeTasks = tasks.filter((task) => !task.isArchived)
  const total = activeTasks.length
  const counts = { low: 0, medium: 0, high: 0 }
  activeTasks.forEach((task) => { counts[task.priority] += 1 })

  return TASK_PRIORITIES.map((priority) => ({
    priority,
    count: counts[priority],
    percent: total === 0 ? 0 : Math.round((counts[priority] / total) * 100),
  }))
}

export function getWeeklyCompletionData(tasks) {
  const today = getTodayDate()
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = addDaysToDate(today, index - 6)
    return { date, label: formatWeekdayShort(date), count: 0 }
  })
  const dayMap = new Map(days.map((day) => [day.date, day]))

  tasks.forEach((task) => {
    if (task.isArchived || task.status !== 'completed' || !task.completedAt) return
    const day = dayMap.get(task.completedAt.slice(0, 10))
    if (day) day.count += 1
  })

  return days
}

export function getRecentActivity(tasks, limit = 6) {
  return [...tasks]
    .sort((a, b) => (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt))
    .slice(0, limit)
    .map((task) => ({
      id: task.id,
      title: task.title,
      timestamp: task.updatedAt || task.createdAt,
      action: task.isArchived
        ? 'archived'
        : task.status === 'completed'
          ? 'completed'
          : task.createdAt === task.updatedAt
            ? 'created'
            : 'updated',
    }))
}

export function getUpcomingDeadlines(tasks, limit = 5) {
  const today = getTodayDate()

  return tasks
    .filter((task) => !task.isArchived && task.status !== 'completed' && task.dueDate && task.dueDate >= today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, limit)
}

export function filterTasks(tasks, { status = 'all', priority = 'all', due = 'all', search = '' } = {}) {
  const term = search.trim().toLowerCase()

  return tasks.filter((task) => {
    if (status !== 'all' && task.status !== status) return false
    if (priority !== 'all' && task.priority !== priority) return false
    if (due !== 'all' && !matchesDueFilter(task, due)) return false
    if (term && !task.title.toLowerCase().includes(term) && !task.description.toLowerCase().includes(term)) return false
    return true
  })
}

function matchesDueFilter(task, due) {
  if (due === 'overdue') return isTaskOverdue(task)
  if (due === 'no-date') return !task.dueDate
  if (!task.dueDate) return false

  const today = getTodayDate()
  if (due === 'today') return task.dueDate === today
  if (due === 'week') return task.dueDate >= today && task.dueDate <= addDaysToDate(today, 7)
  return true
}

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 }

export function sortTasks(tasks, sortBy = 'created-desc') {
  const sorted = [...tasks]

  switch (sortBy) {
    case 'created-asc':
      sorted.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      break
    case 'due-asc':
      sorted.sort((a, b) => dueSortValue(a) - dueSortValue(b))
      break
    case 'due-desc':
      sorted.sort((a, b) => dueSortValue(b) - dueSortValue(a))
      break
    case 'priority':
      sorted.sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority])
      break
    case 'created-desc':
    default:
      sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  return sorted
}

function dueSortValue(task) {
  return task.dueDate ? new Date(`${task.dueDate}T00:00:00`).getTime() : Infinity
}

export function formatDueDate(value) {
  if (!value || !isValidDate(value)) return 'No due date'

  const date = new Date(`${value}T12:00:00`)
  const today = getTodayDate()
  if (value === today) return 'Today'
  if (value === addDaysToDate(today, 1)) return 'Tomorrow'
  if (value === addDaysToDate(today, -1)) return 'Yesterday'

  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}

export function formatWeekdayShort(value) {
  return new Intl.DateTimeFormat(undefined, { weekday: 'short' }).format(new Date(`${value}T12:00:00`))
}

export function formatRelativeTime(isoString) {
  const then = new Date(isoString).getTime()
  if (Number.isNaN(then)) return ''

  const diffMs = Math.max(0, Date.now() - then)
  const minute = 60000
  const hour = 3600000
  const day = 86400000

  if (diffMs < minute) return 'Just now'
  if (diffMs < hour) return `${Math.floor(diffMs / minute)}m ago`
  if (diffMs < day) return `${Math.floor(diffMs / hour)}h ago`
  if (diffMs < day * 7) return `${Math.floor(diffMs / day)}d ago`

  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(then)
}
