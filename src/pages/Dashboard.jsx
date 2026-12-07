import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar.jsx'
import Header from '../components/layout/Header.jsx'
import TaskFilters from '../components/tasks/TaskFilters.jsx'
import TaskForm from '../components/tasks/TaskForm.jsx'
import TaskList from '../components/tasks/TaskList.jsx'
import TaskStats from '../components/tasks/TaskStats.jsx'
import TaskViewToggle from '../components/tasks/TaskViewToggle.jsx'
import useTasks from '../hooks/useTasks.js'
import { filterTasks, getTaskStats } from '../utils/taskUtils.js'

export default function Dashboard({ theme, onToggleTheme }) {
  const { tasks, addTask, updateTask, deleteTask, toggleTask } = useTasks()
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedFilter = searchParams.get('filter')
  const filter = ['all', 'active', 'completed'].includes(requestedFilter) ? requestedFilter : 'all'
  const activeNavigation = searchParams.has('filter') ? filter : 'dashboard'
  const [searchText, setSearchText] = useState('')
  const [editingTask, setEditingTask] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [view, setView] = useState(readSavedView)

  const visibleTasks = filterTasks(tasks, filter, searchText)
  const stats = getTaskStats(tasks)

  function changeFilter(nextFilter) {
    setSearchParams(nextFilter === 'dashboard' ? {} : { filter: nextFilter }, { replace: true })
    setIsSidebarOpen(false)
  }

  function changeView(nextView) {
    setView(nextView)
    try {
      window.localStorage.setItem('taskflow.view', nextView)
    } catch {
      // The view still changes for this session when storage is unavailable.
    }
  }

  function openNewTask() {
    setEditingTask(null)
    setIsFormOpen(true)
  }

  function openEditTask(task) {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  function saveTask(taskDetails) {
    if (editingTask) updateTask(editingTask.id, taskDetails)
    else addTask(taskDetails)
    setIsFormOpen(false)
    setEditingTask(null)
  }

  function confirmDeleteTask(id) {
    const task = tasks.find((item) => item.id === id)
    if (!task) return
    if (window.confirm(`Delete "${task.title}"? This cannot be undone.`)) deleteTask(id)
  }

  return (
    <div className="app-shell">
      <Sidebar
        filter={activeNavigation}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onFilterChange={changeFilter}
        onToggleTheme={onToggleTheme}
        theme={theme}
      />
      <div className="main-column">
        <Header
          onAddTask={openNewTask}
          onSearchChange={setSearchText}
          onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
          searchText={searchText}
          sidebarOpen={isSidebarOpen}
        />
        <main className="page-content">
          <div className="welcome-row">
            <div>
              <span className="eyebrow">YOUR WORKSPACE</span>
              <h2>Make today count<span>.</span></h2>
              <p>A little progress, one task at a time.</p>
            </div>
            <div className="today-chip">{new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}</div>
          </div>

          <TaskStats stats={stats} />

          <section aria-labelledby="tasks-heading" className="tasks-section">
            <div className="section-heading">
              <div>
                <h2 id="tasks-heading">Your tasks</h2>
                <span className="task-count">{visibleTasks.length}</span>
              </div>
              <button className="text-action" onClick={openNewTask} type="button">+ Add task</button>
            </div>
            <div className="task-toolbar">
              <TaskFilters filter={filter} onFilterChange={changeFilter} />
              <TaskViewToggle onChange={changeView} view={view} />
              <span className="results-label">{visibleTasks.length} {visibleTasks.length === 1 ? 'task' : 'tasks'}</span>
            </div>
            <TaskList
              hasTasks={tasks.length > 0}
              onAddTask={openNewTask}
              onClearSearch={() => setSearchText('')}
              onDelete={confirmDeleteTask}
              onEdit={openEditTask}
              onToggle={toggleTask}
              view={view}
              searchText={searchText}
              tasks={visibleTasks}
            />
          </section>
        </main>
      </div>

      {isFormOpen && (
        <TaskForm
          key={editingTask?.id ?? 'new-task'}
          onClose={() => setIsFormOpen(false)}
          onSave={saveTask}
          task={editingTask}
        />
      )}
    </div>
  )
}

function readSavedView() {
  try {
    return window.localStorage.getItem('taskflow.view') === 'cards' ? 'cards' : 'list'
  } catch {
    return 'list'
  }
}