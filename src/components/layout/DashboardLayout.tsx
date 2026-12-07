import type { ReactNode } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

interface DashboardLayoutProps {
  children: ReactNode
  onAddTask: () => void
}

export default function DashboardLayout({ children, onAddTask }: DashboardLayoutProps) {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-column">
        <Header onAddTask={onAddTask} />
        <main className="page-content">{children}</main>
      </div>
    </div>
  )
}