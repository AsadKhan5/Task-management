import { TriangleAlert } from 'lucide-react'

export default function ConfirmDialog({
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'danger',
  onConfirm,
  onCancel,
}) {
  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onCancel()
    }}>
      <section aria-labelledby="confirm-dialog-title" aria-modal="true" className="confirm-dialog" role="alertdialog">
        <span className={`confirm-icon confirm-icon-${tone}`}><TriangleAlert size={20} /></span>
        <h2 id="confirm-dialog-title">{title}</h2>
        {description && <p>{description}</p>}
        <div className="form-actions">
          <button className="button button-secondary" onClick={onCancel} type="button">{cancelLabel}</button>
          <button className={`button ${tone === 'danger' ? 'button-danger' : 'button-primary'}`} onClick={onConfirm} type="button">
            {confirmLabel}
          </button>
        </div>
      </section>
    </div>
  )
}
