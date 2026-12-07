export type TaskPriority = 'low' | 'medium' | 'high'
export type TaskStatusFilter = 'all' | 'active' | 'completed'

export interface Task {
  id: string
  title: string
  description: string
  priority: TaskPriority
  dueDate: string
  completed: boolean
  createdAt: string
}

export type TaskInput = Pick<Task, 'title' | 'description' | 'priority' | 'dueDate'>

export interface TaskStatsData {
  total: number
  active: number
  completed: number
  dueToday: number
}