import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import type { Achievement } from '../lib/types'

export function BadgeToast(props: { achievement: Achievement; onDone: () => void }) {
  const ref = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' })
    }, el)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const t = window.setTimeout(props.onDone, 3200)
    return () => window.clearTimeout(t)
  }, [props])

  return (
    <div ref={ref} className="card toast">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ fontSize: 26 }}>{props.achievement.icon}</div>
          <div>
            <div className="h-serif" style={{ fontWeight: 800 }}>
              Достижение открыто: {props.achievement.title}
            </div>
            <div className="muted" style={{ fontSize: 13, marginTop: 2 }}>
              {props.achievement.description}
            </div>
          </div>
        </div>
        <button className="btn secondary" onClick={props.onDone}>
          Ок
        </button>
      </div>
    </div>
  )
}


