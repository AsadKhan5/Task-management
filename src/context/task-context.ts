import { createContext } from 'react'
import type { Task, TaskInput } from '../types/task.types'

interface TaskContextValue {
  tasks: Task[]
  addTask: (input: TaskInput) => void
  updateTask: (id: string, input: TaskInput) => void
  toggleTask: (id: string) => void
  deleteTask: (id: string) => void
}

export const TaskContext = createContext<TaskContextValue | null>(null)