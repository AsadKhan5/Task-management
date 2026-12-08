import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { TaskProvider } from './context/TaskContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import AppLayout from './components/layout/AppLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Tasks from './pages/Tasks.jsx'
import Archived from './pages/Archived.jsx'
import Settings from './pages/Settings.jsx'
import NotFound from './pages/NotFound.jsx'

const THEME_STORAGE_KEY = 'taskflow.theme'

function readSavedTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export default function App() {
  const [theme, setTheme] = useState(readSavedTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // The app remains usable when browser storage is unavailable.
    }
  }, [theme])

  function toggleTheme() {
    setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')
  }

  return (
    <BrowserRouter>
      <ToastProvider>
        <TaskProvider>
          <Routes>
            <Route element={<AppLayout onToggleTheme={toggleTheme} theme={theme} />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/archived" element={<Archived />} />
              <Route path="/settings" element={<Settings onToggleTheme={toggleTheme} theme={theme} />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TaskProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}
