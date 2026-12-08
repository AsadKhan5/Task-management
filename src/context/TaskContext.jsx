import { createContext, useEffect, useReducer } from 'react'
import { normalizeTask } from '../utils/taskUtils.js'

const TASK_STORAGE_KEY = 'daybook.tasks'

// Context is exported beside its provider so the custom hook can read the same value.
export const TaskContext = createContext(null)

function loadTasks() {
  try {
    const savedTasks = window.localStorage.getItem(TASK_STORAGE_KEY)
    if (!savedTasks) return []

    const parsedTasks = JSON.parse(savedTasks)
    if (!Array.isArray(parsedTasks)) return []

    return parsedTasks
      .map(normalizeTask)
      .filter((task) => task !== null)
  } catch {
    return []
  }
}

function taskReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return { tasks: [action.payload, ...state.tasks] }

    case 'UPDATE_TASK': {
      const taskExists = state.tasks.some((task) => task.id === action.payload.id)
      if (!taskExists) return state

      return {
        tasks: state.tasks.map((task) => task.id === action.payload.id
          ? { ...task, ...action.payload.updates, updatedAt: new Date().toISOString() }
          : task),
      }
    }

    case 'SET_STATUS': {
      const { id, status } = action.payload
      return {
        tasks: state.tasks.map((task) => task.id === id
          ? {
            ...task,
            status,
            completedAt: status === 'completed' ? new Date().toISOString() : null,
            updatedAt: new Date().toISOString(),
          }
          : task),
      }
    }

    case 'ARCHIVE_TASK':
      return {
        tasks: state.tasks.map((task) => task.id === action.payload
          ? { ...task, isArchived: true, archivedAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
          : task),
      }

    case 'RESTORE_TASK':
      return {
        tasks: state.tasks.map((task) => task.id === action.payload
          ? { ...task, isArchived: false, archivedAt: null, updatedAt: new Date().toISOString() }
          : task),
      }

    case 'DELETE_TASK': {
      const remainingTasks = state.tasks.filter((task) => task.id !== action.payload)
      if (remainingTasks.length === state.tasks.length) return state
      return { tasks: remainingTasks }
    }

    case 'CLEAR_ARCHIVED':
      return { tasks: state.tasks.filter((task) => !task.isArchived) }

    case 'CLEAR_ALL':
      return { tasks: [] }

    default:
      return state
  }
}

function createTaskId() {
  return window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, null, () => ({ tasks: loadTasks() }))

  useEffect(() => {
    try {
      window.localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(state.tasks))
    } catch {
      // Task actions still work for the current session without localStorage.
    }
  }, [state.tasks])

  function addTask(taskDetails) {
    const timestamp = new Date().toISOString()
    dispatch({
      type: 'ADD_TASK',
      payload: {
        ...taskDetails,
        id: createTaskId(),
        status: taskDetails.status ?? 'pending',
        isArchived: false,
        archivedAt: null,
        createdAt: timestamp,
        updatedAt: timestamp,
        completedAt: taskDetails.status === 'completed' ? timestamp : null,
      },
    })
  }

  function updateTask(id, updates) {
    dispatch({ type: 'UPDATE_TASK', payload: { id, updates } })
  }

  function setTaskStatus(id, status) {
    dispatch({ type: 'SET_STATUS', payload: { id, status } })
  }

  function archiveTask(id) {
    dispatch({ type: 'ARCHIVE_TASK', payload: id })
  }

  function restoreTask(id) {
    dispatch({ type: 'RESTORE_TASK', payload: id })
  }

  function deleteTask(id) {
    dispatch({ type: 'DELETE_TASK', payload: id })
  }

  function clearArchivedTasks() {
    dispatch({ type: 'CLEAR_ARCHIVED' })
  }

  function clearAllTasks() {
    dispatch({ type: 'CLEAR_ALL' })
  }

  const contextValue = {
    tasks: state.tasks,
    addTask,
    updateTask,
    setTaskStatus,
    archiveTask,
    restoreTask,
    clearArchivedTasks,
    clearAllTasks,
    deleteTask,
  }

  return <TaskContext.Provider value={contextValue}>{children}</TaskContext.Provider>
}
