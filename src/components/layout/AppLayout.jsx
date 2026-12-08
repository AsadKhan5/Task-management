import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Header from './Header.jsx'
import TaskForm from '../tasks/TaskForm.jsx'
import useTasks from '../../hooks/useTasks.js'
import useToast from '../../hooks/useToast.js'

const PAGE_META = {
  '/': {
    breadcrumb: 'Workspace / Dashboard',
    title: 'Dashboard',
    subtitle: 'An overview of your productivity and progress.',
    showAddTask: true,
  },
  '/tasks': {
    breadcrumb: 'Workspace / All Tasks',
    title: 'All Tasks',
    subtitle: 'Browse, filter, and manage every task in one place.',
    showAddTask: true,
  },
  '/archived': {
    breadcrumb: 'Workspace / Archived',
    title: 'Archived Tasks',
    subtitle: 'Review, restore, or permanently remove archived tasks.',
    showAddTask: false,
  },
  '/settings': {
    breadcrumb: 'Workspace / Settings',
    title: 'Settings',
    subtitle: 'Manage appearance and workspace preferences.',
    showAddTask: false,
  },
}

function readSavedCollapsed() {
  try {
    return window.localStorage.getItem('taskflow.sidebar-collapsed') === 'true'
  } catch {
    return false
  }
}

export default function AppLayout({ theme, onToggleTheme }) {
  const location = useLocation()
  const { addTask, updateTask } = useTasks()
  const { showSuccess } = useToast()

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(readSavedCollapsed)
  const [formState, setFormState] = useState({ isOpen: false, task: null })

  const pageMeta = PAGE_META[location.pathname] ?? PAGE_META['/']

  function toggleCollapsed() {
    setIsSidebarCollapsed((collapsed) => {
      const next = !collapsed
      try {
        window.localStorage.setItem('taskflow.sidebar-collapsed', String(next))
      } catch {
        // Collapse state still changes for this session when storage is unavailable.
      }
      return next
    })
  }

  function openNewTask() {
    setFormState({ isOpen: true, task: null })
  }

  function openEditTask(task) {
    setFormState({ isOpen: true, task })
  }

  function closeForm() {
    setFormState({ isOpen: false, task: null })
  }

  function saveTask(taskDetails) {
    if (formState.task) {
      updateTask(formState.task.id, taskDetails)
      showSuccess('Task updated successfully.')
    } else {
      addTask(taskDetails)
      showSuccess('Task created successfully.')
    }
    closeForm()
  }

  return (
    <div className="app-shell">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onToggleCollapsed={toggleCollapsed}
        onToggleTheme={onToggleTheme}
        theme={theme}
      />
      <div className={`main-column${isSidebarCollapsed ? ' main-column-expanded' : ''}`}>
        <Header
          breadcrumb={pageMeta.breadcrumb}
          onAddTask={openNewTask}
          onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
          showAddTask={pageMeta.showAddTask}
          sidebarOpen={isSidebarOpen}
          subtitle={pageMeta.subtitle}
          title={pageMeta.title}
        />
        <main className="page-content">
          <Outlet context={{ onEditTask: openEditTask, onAddTask: openNewTask }} />
        </main>
      </div>

      {formState.isOpen && (
        <TaskForm
          key={formState.task?.id ?? 'new-task'}
          onClose={closeForm}
          onSave={saveTask}
          task={formState.task}
        />
      )}
    </div>
  )
}
