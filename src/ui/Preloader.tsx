import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Preloader(props: { visible: boolean }) {
  const reduceMotion = useReducedMotion()
  const rootRef = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.quillLine',
        { x: -120, opacity: 0.0 },
        { x: 120, opacity: 0.9, duration: 1.1, ease: 'power2.inOut', repeat: -1, yoyo: true },
      )
      gsap.fromTo(
        '.quillFeather',
        { rotate: -6, y: 0 },
        { rotate: 6, y: -6, duration: 1.6, ease: 'sine.inOut', repeat: -1, yoyo: true },
      )
    }, root)
    return () => ctx.revert()
  }, [reduceMotion])

  if (!props.visible) return null

  return (
    <div ref={rootRef} className="preloader">
      <div className="quill">
        <div className="quillFeather" style={{ fontSize: 44, opacity: 0.92 }}>
          🪶
        </div>
        <div className="quillLine" />
        <div className="muted" style={{ position: 'absolute', bottom: 14, fontSize: 12, letterSpacing: 0.5 }}>
          загружаем путешествие…
        </div>
      </div>
    </div>
  )
}


