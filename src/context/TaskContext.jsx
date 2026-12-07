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
          ? { ...task, ...action.payload.updates }
          : task),
      }
    }

    case 'DELETE_TASK': {
      const remainingTasks = state.tasks.filter((task) => task.id !== action.payload)
      if (remainingTasks.length === state.tasks.length) return state
      return { tasks: remainingTasks }
    }

    case 'TOGGLE_TASK':
      return {
        tasks: state.tasks.map((task) => task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task),
      }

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
    dispatch({
      type: 'ADD_TASK',
      payload: {
        ...taskDetails,
        id: createTaskId(),
        completed: false,
        createdAt: new Date().toISOString(),
      },
    })
  }

  function updateTask(id, updates) {
    dispatch({ type: 'UPDATE_TASK', payload: { id, updates } })
  }

  function deleteTask(id) {
    dispatch({ type: 'DELETE_TASK', payload: id })
  }

  function toggleTask(id) {
    dispatch({ type: 'TOGGLE_TASK', payload: id })
  }

  const contextValue = { tasks: state.tasks, addTask, updateTask, deleteTask, toggleTask }

  return <TaskContext.Provider value={contextValue}>{children}</TaskContext.Provider>
}