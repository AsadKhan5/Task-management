import { useEffect, useState, type ReactNode } from 'react'
import type { Task, TaskInput } from '../types/task.types'
import { TaskContext } from './task-context'
import { createSampleTasks, isTask } from '../utils/task.utils'

const storageKey = 'daybook.tasks'

function loadTasks(): Task[] {
  try {
    const stored = window.localStorage.getItem(storageKey)
    if (!stored) return createSampleTasks()
    const parsed: unknown = JSON.parse(stored)
    return Array.isArray(parsed) && parsed.every(isTask) ? parsed : createSampleTasks()
  } catch {
    return createSampleTasks()
  }
}

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(tasks))
  }, [tasks])

  function addTask(input: TaskInput) {
    const task: Task = {
      ...input,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks((current) => [task, ...current])
  }

  function updateTask(id: string, input: TaskInput) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, ...input } : task))
  }

  function toggleTask(id: string) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task))
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, toggleTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  )
}