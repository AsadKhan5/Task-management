export const TASK_CATEGORIES = ['Work', 'Personal', 'Study', 'Other']

const VALID_PRIORITIES = ['low', 'medium', 'high']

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

  return {
    id: value.id,
    title,
    description: typeof value.description === 'string' ? value.description : '',
    priority: VALID_PRIORITIES.includes(value.priority) ? value.priority : 'medium',
    category: TASK_CATEGORIES.includes(value.category) ? value.category : 'Other',
    dueDate: typeof value.dueDate === 'string' && isValidDate(value.dueDate) ? value.dueDate : '',
    completed: value.completed === true,
    createdAt: typeof value.createdAt === 'string' ? value.createdAt : new Date().toISOString(),
  }
}

export function getTaskStats(tasks) {
  const completed = tasks.filter((task) => task.completed).length
  const total = tasks.length

  return {
    total,
    active: total - completed,
    completed,
    completionPercent: total === 0 ? 0 : Math.round((completed / total) * 100),
  }
}

export function filterTasks(tasks, filter, searchText) {
  const searchTerm = searchText.trim().toLowerCase()

  return tasks.filter((task) => {
    if (filter === 'active' && task.completed) return false
    if (filter === 'completed' && !task.completed) return false
    return task.title.toLowerCase().includes(searchTerm)
  })
}

export function isTaskOverdue(task) {
  if (task.completed || !task.dueDate) return false
  return task.dueDate < getTodayDate()
}

export function getTodayDate() {
  const now = new Date()
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return localDate.toISOString().slice(0, 10)
}

export function formatDueDate(value) {
  if (!value || !isValidDate(value)) return 'No due date'

  const date = new Date(`${value}T12:00:00`)
  const today = getTodayDate()
  if (value === today) return 'Today'

  const tomorrow = new Date(`${today}T12:00:00`)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const tomorrowValue = new Date(tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10)
  if (value === tomorrowValue) return 'Tomorrow'

  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}