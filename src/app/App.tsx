import { BrowserRouter } from 'react-router-dom'
import { TaskProvider } from '../context/TaskContext'
import AppRouter from './router'

export default function App() {
  return (
    <BrowserRouter>
      <TaskProvider>
        <AppRouter />
      </TaskProvider>
    </BrowserRouter>
  )
}