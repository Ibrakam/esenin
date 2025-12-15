import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useOnceVisible } from '../hooks/useOnceVisible'
import type { Period, PeriodId } from '../lib/types'
import { periodLabel } from '../lib/game'

gsap.registerPlugin(ScrollTrigger)

export function TimelineSection(props: {
  id: string
  periods: Period[]
  completed: Partial<Record<PeriodId, true>>
  maxUnlockedIndex: number
  onGoTo: (id: PeriodId) => void
  onVisible: () => void
}) {
  const reduceMotion = useReducedMotion()
  const ref = useOnceVisible<HTMLElement>(props.onVisible, { rootId: 'scroller', threshold: 0.4 })
  const rootRef = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    rootRef.current = ref.current
    const el = rootRef.current
    if (!el) return
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tlReveal',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 70%' },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [reduceMotion, ref])

  return (
    <section id={props.id} ref={ref} className="snapSection grain" aria-label="Путеводитель по времени">
      <div className="wrap">
        <h2 className="h-serif tlReveal lifeTitle">Жизненный путь</h2>

        <div className="card tlReveal lifePathCard" aria-label="Жизненный путь: вехи">
          <div className="lifeTrack" role="list">
            <div className="lifeLine" aria-hidden="true" />
            {props.periods.map((p, idx) => {
              const done = !!props.completed[p.id]
              const locked = idx > props.maxUnlockedIndex
              const current = idx === props.maxUnlockedIndex && !done
              const year = (p.years.match(/\d{4}/)?.[0] ?? p.years).slice(0, 4)
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`lifeNode ${locked ? 'locked' : ''}`}
                  role="listitem"
                  onClick={() => props.onGoTo(p.id)}
                  disabled={locked}
                  title={locked ? 'Сначала пройдите викторину в текущей главе' : `Открыть: ${p.title}`}
                >
                  <span className={`lifeCircle ${done ? 'done' : ''} ${current ? 'current' : ''}`}>
                    <span className="lifeYear">{year}</span>
                    {locked ? <span className="lifeLock" aria-hidden="true">🔒</span> : null}
                    {done ? <span className="lifeCheck" aria-hidden="true">✓</span> : null}
                  </span>
                  <span className={`lifeLabel ${locked ? 'locked' : ''}`}>{periodLabel(p.id)}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="card tlReveal" style={{ padding: 16, marginTop: 14 }}>
          <div className="h-serif" style={{ fontWeight: 800, fontSize: 20 }}>
            Как играть деликатно
          </div>
          <ul className="muted" style={{ marginTop: 10, paddingLeft: 18, display: 'grid', gap: 8 }}>
            <li>Переход к следующей главе откроется после викторины (2 вопроса, без оценок и давления).</li>
            <li>В каждой главе спрятан фрагмент стихотворения: найдите маленькую 🧩 на фото и нажмите (или тапните) по ней.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}


