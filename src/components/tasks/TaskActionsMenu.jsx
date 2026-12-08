import { useEffect, useRef, useState } from 'react'
import { MoreVertical } from 'lucide-react'

export default function TaskActionsMenu({ label, actions }) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    function handlePointerDown(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) setIsOpen(false)
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div className="actions-menu" ref={containerRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={label}
        className="icon-button"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <MoreVertical size={16} />
      </button>
      {isOpen && (
        <div className="actions-menu-popover" role="menu">
          {actions.map(({ key, label: actionLabel, icon: Icon, onClick, tone }) => (
            <button
              className={`actions-menu-item${tone ? ` tone-${tone}` : ''}`}
              key={key}
              onClick={() => {
                setIsOpen(false)
                onClick()
              }}
              role="menuitem"
              type="button"
            >
              <Icon size={15} />
              <span>{actionLabel}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
