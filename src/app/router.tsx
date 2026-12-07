import { Route, Routes } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'
import NotFound from '../pages/NotFound'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/tasks" element={<Dashboard />} />
      <Route path="/completed" element={<Dashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}