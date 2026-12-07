import { useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import DashboardLayout from '../components/layout/DashboardLayout'
import TaskFilters from '../components/tasks/TaskFilters'
import TaskForm from '../components/tasks/TaskForm'
import TaskList from '../components/tasks/TaskList'
import TaskStats from '../components/tasks/TaskStats'
import { useTasks } from '../hooks/useTasks'
import type { Task, TaskInput, TaskStatusFilter } from '../types/task.types'
import { filterAndSortTasks, getTaskStats } from '../utils/task.utils'

function filterFromPath(pathname: string): TaskStatusFilter {
  if (pathname === '/completed') return 'completed'
  if (pathname === '/tasks') return 'active'
  return 'all'
}

export default function Dashboard() {
  const { pathname } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const { tasks, addTask, updateTask, toggleTask, deleteTask } = useTasks()
  const [query, setQuery] = useState('')
  const [formTask, setFormTask] = useState<Task | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const pathFilter = filterFromPath(pathname)
  const requestedFilter = searchParams.get('filter')
  const filter: TaskStatusFilter = requestedFilter === 'all' || requestedFilter === 'active' || requestedFilter === 'completed'
    ? requestedFilter
    : pathFilter

  function changeFilter(nextFilter: TaskStatusFilter) {
    setSearchParams(nextFilter === pathFilter ? {} : { filter: nextFilter }, { replace: true })
  }

  const visibleTasks = filterAndSortTasks(tasks, filter, query)
  const stats = getTaskStats(tasks)
  const completedPercent = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0

  function openNewTask() {
    setFormTask(null)
    setIsFormOpen(true)
  }

  function openEditTask(task: Task) {
    setFormTask(task)
    setIsFormOpen(true)
  }

  function submitTask(input: TaskInput) {
    if (formTask) updateTask(formTask.id, input)
    else addTask(input)
    setIsFormOpen(false)
    setFormTask(null)
  }

  return (
    <DashboardLayout onAddTask={openNewTask}>
      <div className="welcome-row">
        <div>
          <span className="eyebrow">YOUR PERSONAL WORKSPACE</span>
          <h1>Make today count<span>.</span></h1>
          <p>A little progress, one task at a time.</p>
        </div>
        <div className="completion-note"><div className="completion-ring" style={{ '--progress': `${completedPercent}%` } as React.CSSProperties}><span>{completedPercent}%</span></div><div><strong>Day progress</strong><span>{stats.completed} of {stats.total} complete</span></div></div>
      </div>

      <TaskStats stats={stats} />

      <section className="tasks-section" aria-labelledby="tasks-heading">
        <div className="section-heading">
          <div><h2 id="tasks-heading">Your tasks</h2><span className="task-count">{visibleTasks.length}</span></div>
          <button className="text-action" onClick={openNewTask} type="button">+ Add task</button>
        </div>
        <TaskFilters filter={filter} onFilterChange={changeFilter} onQueryChange={setQuery} query={query} />
        <TaskList onAddTask={openNewTask} onDelete={deleteTask} onEdit={openEditTask} onToggle={toggleTask} tasks={visibleTasks} />
      </section>

      {isFormOpen && <TaskForm key={formTask?.id ?? 'new-task'} onClose={() => setIsFormOpen(false)} onSubmit={submitTask} task={formTask} />}
    </DashboardLayout>
  )
}