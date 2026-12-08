import { createContext, useCallback, useRef, useState } from 'react'
import { CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'

export const ToastContext = createContext(null)

const TOAST_ICONS = {
  success: CheckCircle2,
  error: TriangleAlert,
  info: Info,
}

const TOAST_DURATION = 4000

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const counterRef = useRef(0)

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback((message, type = 'info') => {
    counterRef.current += 1
    const id = counterRef.current
    setToasts((current) => [...current, { id, message, type }])
    window.setTimeout(() => dismissToast(id), TOAST_DURATION)
  }, [dismissToast])

  const contextValue = {
    showToast,
    showSuccess: (message) => showToast(message, 'success'),
    showError: (message) => showToast(message, 'error'),
    showInfo: (message) => showToast(message, 'info'),
  }

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div aria-live="polite" className="toast-viewport">
        {toasts.map((toast) => {
          const Icon = TOAST_ICONS[toast.type] ?? Info
          return (
            <div className={`toast toast-${toast.type}`} key={toast.id} role="status">
              <Icon size={17} />
              <p>{toast.message}</p>
              <button aria-label="Dismiss notification" className="toast-close" onClick={() => dismissToast(toast.id)} type="button">
                <X size={14} />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
