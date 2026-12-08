import { useMemo, useState } from 'react'
import { Archive } from 'lucide-react'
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

export default function Archived() {
  const { tasks, restoreTask, deleteTask } = useTasks()
  const { showSuccess } = useToast()

  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('created-desc')
  const [view, setView] = useState(readSavedView)
  const [selectedTaskId, setSelectedTaskId] = useState(null)
  const [pendingDeleteId, setPendingDeleteId] = useState(null)

  const archivedTasks = useMemo(() => tasks.filter((task) => task.isArchived), [tasks])
  const filteredTasks = useMemo(
    () => sortTasks(filterTasks(archivedTasks, { search }), sortBy),
    [archivedTasks, search, sortBy],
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

  function handleRestore(id) {
    restoreTask(id)
    showSuccess('Task restored to your active list.')
    setSelectedTaskId(null)
  }

  function confirmDelete() {
    deleteTask(pendingDeleteId)
    showSuccess('Task permanently deleted.')
    setPendingDeleteId(null)
    setSelectedTaskId(null)
  }

  return (
    <>
      <TaskToolbar
        onSearchChange={setSearch}
        onSortChange={setSortBy}
        onViewChange={changeView}
        resultCount={filteredTasks.length}
        search={search}
        sortBy={sortBy}
        view={view}
      />

      <TaskList
        emptyDescription="Tasks you archive will show up here. Nothing to clean up yet."
        emptyIcon={<Archive size={22} />}
        emptyTitle="No archived tasks"
        hasTasks={archivedTasks.length > 0}
        mode="archived"
        onClearSearch={() => setSearch('')}
        onDelete={setPendingDeleteId}
        onRestore={handleRestore}
        onView={(task) => setSelectedTaskId(task.id)}
        searchText={search}
        tasks={filteredTasks}
        view={view}
      />

      {selectedTask && (
        <TaskDetailModal
          mode="archived"
          onClose={() => setSelectedTaskId(null)}
          onDelete={setPendingDeleteId}
          onRestore={handleRestore}
          task={selectedTask}
        />
      )}

      {pendingDeleteTask && (
        <ConfirmDialog
          confirmLabel="Delete permanently"
          description={`Permanently delete "${pendingDeleteTask.title}"? This cannot be undone.`}
          onCancel={() => setPendingDeleteId(null)}
          onConfirm={confirmDelete}
          title="Delete this task permanently?"
        />
      )}
    </>
  )
}
