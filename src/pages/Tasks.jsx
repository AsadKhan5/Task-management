import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import useTasks from '../hooks/useTasks.js'
import useToast from '../hooks/useToast.js'
import TaskToolbar from '../components/tasks/TaskToolbar.jsx'
import TaskList from '../components/tasks/TaskList.jsx'
import TaskDetailModal from '../components/tasks/TaskDetailModal.jsx'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'
import { filterTasks, sortTasks } from '../utils/taskUtils.js'

function readSavedView() {
  try {
    return window.localStorage.getItem('taskflow.view') === 'cards' ? 'cards' : 'list'
  } catch {
    return 'list'
  }
}

export default function Tasks() {
  const { tasks, setTaskStatus, updateTask, archiveTask, deleteTask } = useTasks()
  const { onEditTask, onAddTask } = useOutletContext()
  const { showSuccess } = useToast()

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [priority, setPriority] = useState('all')
  const [due, setDue] = useState('all')
  const [sortBy, setSortBy] = useState('created-desc')
  const [view, setView] = useState(readSavedView)
  const [selectedTaskId, setSelectedTaskId] = useState(null)
  const [pendingDeleteId, setPendingDeleteId] = useState(null)

  const activeTasks = useMemo(() => tasks.filter((task) => !task.isArchived), [tasks])
  const filteredTasks = useMemo(
    () => sortTasks(filterTasks(activeTasks, { status, priority, due, search }), sortBy),
    [activeTasks, status, priority, due, search, sortBy],
  )
  const selectedTask = selectedTaskId ? tasks.find((task) => task.id === selectedTaskId) : null
  const pendingDeleteTask = pendingDeleteId ? tasks.find((task) => task.id === pendingDeleteId) : null

  function changeView(nextView) {
    setView(nextView)
    try {
      window.localStorage.setItem('taskflow.view', nextView)
    } catch {
      // The view still changes for this session when storage is unavailable.
    }
  }

  function clearFilters() {
    setSearch('')
    setStatus('all')
    setPriority('all')
    setDue('all')
  }

  function handleStatusChange(id, nextStatus) {
    setTaskStatus(id, nextStatus)
    showSuccess('Task status updated.')
  }

  function handlePriorityChange(id, nextPriority) {
    updateTask(id, { priority: nextPriority })
    showSuccess('Task priority updated.')
  }

  function handleArchive(id) {
    archiveTask(id)
    showSuccess('Task archived. Find it in Archived Tasks.')
    setSelectedTaskId(null)
  }

  function confirmDelete() {
    deleteTask(pendingDeleteId)
    showSuccess('Task deleted.')
    setPendingDeleteId(null)
    setSelectedTaskId(null)
  }

  return (
    <>
      <TaskToolbar
        due={due}
        onDueChange={setDue}
        onPriorityChange={setPriority}
        onSearchChange={setSearch}
        onSortChange={setSortBy}
        onStatusChange={setStatus}
        onViewChange={changeView}
        priority={priority}
        resultCount={filteredTasks.length}
        search={search}
        sortBy={sortBy}
        status={status}
        view={view}
      />

      <TaskList
        emptyDescription="Add your first task and make a little progress."
        hasTasks={activeTasks.length > 0}
        mode="active"
        onAddTask={onAddTask}
        onArchive={handleArchive}
        onClearSearch={clearFilters}
        onDelete={setPendingDeleteId}
        onEdit={onEditTask}
        onPriorityChange={handlePriorityChange}
        onStatusChange={handleStatusChange}
        onView={(task) => setSelectedTaskId(task.id)}
        searchText={search}
        tasks={filteredTasks}
        view={view}
      />

      {selectedTask && (
        <TaskDetailModal
          mode="active"
          onArchive={handleArchive}
          onClose={() => setSelectedTaskId(null)}
          onDelete={setPendingDeleteId}
          onEdit={(task) => { setSelectedTaskId(null); onEditTask(task) }}
          onPriorityChange={handlePriorityChange}
          onStatusChange={handleStatusChange}
          task={selectedTask}
        />
      )}

      {pendingDeleteTask && (
        <ConfirmDialog
          confirmLabel="Delete task"
          description={`Delete "${pendingDeleteTask.title}"? This cannot be undone.`}
          onCancel={() => setPendingDeleteId(null)}
          onConfirm={confirmDelete}
          title="Delete this task?"
        />
      )}
    </>
  )
}
