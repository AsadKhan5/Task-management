import { useState } from 'react'
import { Archive, Download, Moon, Sun, Trash2 } from 'lucide-react'
import useTasks from '../hooks/useTasks.js'
import useToast from '../hooks/useToast.js'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'
import TaskViewToggle from '../components/tasks/TaskViewToggle.jsx'
import { getTodayDate } from '../utils/taskUtils.js'

function readSavedView() {
  try {
    return window.localStorage.getItem('taskflow.view') === 'cards' ? 'cards' : 'list'
  } catch {
    return 'list'
  }
}

export default function Settings({ theme, onToggleTheme }) {
  const { tasks, clearArchivedTasks, clearAllTasks } = useTasks()
  const { showSuccess } = useToast()
  const [defaultView, setDefaultView] = useState(readSavedView)
  const [confirmAction, setConfirmAction] = useState(null)

  const archivedCount = tasks.filter((task) => task.isArchived).length
  const activeCount = tasks.length - archivedCount

  function changeDefaultView(nextView) {
    setDefaultView(nextView)
    try {
      window.localStorage.setItem('taskflow.view', nextView)
      showSuccess('Default view updated.')
    } catch {
      // The preference still applies for this session when storage is unavailable.
    }
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `taskflow-export-${getTodayDate()}.json`
    link.click()
    URL.revokeObjectURL(url)
    showSuccess('Tasks exported as JSON.')
  }

  function handleClearArchived() {
    clearArchivedTasks()
    showSuccess('Archived tasks permanently deleted.')
    setConfirmAction(null)
  }

  function handleResetWorkspace() {
    clearAllTasks()
    showSuccess('Workspace reset. All tasks were deleted.')
    setConfirmAction(null)
  }

  return (
    <div className="settings-grid">
      <section className="panel">
        <div className="panel-heading">
          <h2>Appearance</h2>
        </div>
        <div className="settings-row">
          <div>
            <h3>Theme</h3>
            <p>Switch between light and dark mode across the whole workspace.</p>
          </div>
          <button className="button button-secondary" onClick={onToggleTheme} type="button">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            {theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
          </button>
        </div>
        <div className="settings-row">
          <div>
            <h3>Default task layout</h3>
            <p>Choose how tasks appear by default on All Tasks and Archived Tasks.</p>
          </div>
          <TaskViewToggle onChange={changeDefaultView} view={defaultView} />
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <h2>Workspace data</h2>
          <span className="panel-subtitle">{activeCount} active · {archivedCount} archived</span>
        </div>
        <div className="settings-row">
          <div>
            <h3>Export tasks</h3>
            <p>Download every task, including archived ones, as a JSON file.</p>
          </div>
          <button className="button button-secondary" onClick={handleExport} type="button">
            <Download size={16} />Export JSON
          </button>
        </div>
        <div className="settings-row">
          <div>
            <h3>Clear archived tasks</h3>
            <p>Permanently delete all {archivedCount} archived task{archivedCount === 1 ? '' : 's'}.</p>
          </div>
          <button className="button button-secondary" disabled={archivedCount === 0} onClick={() => setConfirmAction('archived')} type="button">
            <Archive size={16} />Clear archived
          </button>
        </div>
        <div className="settings-row">
          <div>
            <h3>Reset workspace</h3>
            <p>Permanently delete every task, active and archived. This cannot be undone.</p>
          </div>
          <button className="button button-danger" disabled={tasks.length === 0} onClick={() => setConfirmAction('all')} type="button">
            <Trash2 size={16} />Reset workspace
          </button>
        </div>
      </section>

      {confirmAction === 'archived' && (
        <ConfirmDialog
          confirmLabel="Clear archived"
          description={`Permanently delete all ${archivedCount} archived task${archivedCount === 1 ? '' : 's'}? This cannot be undone.`}
          onCancel={() => setConfirmAction(null)}
          onConfirm={handleClearArchived}
          title="Clear archived tasks?"
        />
      )}

      {confirmAction === 'all' && (
        <ConfirmDialog
          confirmLabel="Reset workspace"
          description="Permanently delete every active and archived task. This cannot be undone."
          onCancel={() => setConfirmAction(null)}
          onConfirm={handleResetWorkspace}
          title="Reset your entire workspace?"
        />
      )}
    </div>
  )
}
