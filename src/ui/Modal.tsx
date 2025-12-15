import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export function Modal(props: {
  title: string
  onClose: () => void
  children: ReactNode
  right?: ReactNode
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') props.onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [props])

  const root = document.getElementById('modal-root') ?? document.body

  return createPortal(
    <div className="modalOverlay" role="dialog" aria-modal="true" aria-label={props.title} onMouseDown={props.onClose}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modalHeader">
          <div className="h-serif" style={{ fontSize: 18, fontWeight: 600 }}>
            {props.title}
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {props.right}
            <button className="btn secondary" onClick={props.onClose}>
              Закрыть
            </button>
          </div>
        </div>
        <div className="modalBody">{props.children}</div>
      </div>
    </div>,
    root,
  )
}


