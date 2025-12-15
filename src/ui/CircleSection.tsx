import { useMemo, useState } from 'react'
import type { CirclePerson } from '../data/circle'
import { useOnceVisible } from '../hooks/useOnceVisible'
import { Modal } from './Modal'

type Pt = { x: number; y: number }

export function CircleSection(props: { people: CirclePerson[]; onVisible: () => void }) {
  const ref = useOnceVisible<HTMLElement>(props.onVisible, { rootId: 'scroller', threshold: 0.35 })
  const [activeId, setActiveId] = useState<CirclePerson['id'] | null>(null)
  const [hoverId, setHoverId] = useState<CirclePerson['id'] | null>(null)

  const byId = useMemo(() => new Map(props.people.map((p) => [p.id, p])), [props.people])
  const active = activeId ? byId.get(activeId) ?? null : null

  const positions: Record<CirclePerson['id'], Pt> = {
    esenin: { x: 300, y: 210 },
    blok: { x: 120, y: 120 },
    klyuev: { x: 120, y: 300 },
    mariengof: { x: 470, y: 120 },
    duncan: { x: 520, y: 260 },
    reich: { x: 460, y: 330 },
    tolstaya: { x: 230, y: 360 },
  }

  const links = useMemo(() => {
    const center = byId.get('esenin')
    if (!center) return []
    return center.links.map((id) => ({ from: 'esenin' as const, to: id }))
  }, [byId])

  const focused = hoverId ?? activeId ?? null

  return (
    <section id="circle" ref={ref} className="snapSection grain" aria-label="Круг Есенина">
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'baseline' }}>
          <h2 className="h-serif" style={{ fontSize: 'clamp(28px, 4vw, 46px)', margin: 0 }}>
            «Круг Есенина»
          </h2>
          <div className="pill">Наведение подсвечивает связи • клик — детали</div>
        </div>
        <div className="muted" style={{ marginTop: 10, maxWidth: 880 }}>
          Интерактивная «созвездная карта» людей рядом с поэтом. Это визуальная метафора: она помогает запомнить имена и контекст.
        </div>

        <div className="card" style={{ marginTop: 16, padding: 12 }}>
          <svg viewBox="0 0 640 420" width="100%" height="auto" role="img" aria-label="Сеть связей">
            <defs>
              <radialGradient id="glowGold" r="60%">
                <stop offset="0%" stopColor="rgba(211,176,103,0.85)" />
                <stop offset="100%" stopColor="rgba(211,176,103,0)" />
              </radialGradient>
            </defs>

            {links.map((l, idx) => {
              const a = positions[l.from]
              const b = positions[l.to]
              const isHot = focused ? l.to === focused || l.from === focused : false
              return (
                <g key={idx}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={isHot ? 'rgba(211,176,103,0.65)' : 'rgba(242,234,210,0.18)'}
                    strokeWidth={isHot ? 2.2 : 1.2}
                  />
                </g>
              )
            })}

            {props.people.map((p) => {
              const pt = positions[p.id]
              const isCenter = p.id === 'esenin'
              const hot = focused ? p.id === focused || (isCenter && focused !== null) : false
              const r = isCenter ? 22 : 15
              return (
                <g
                  key={p.id}
                  onMouseEnter={() => setHoverId(p.id)}
                  onMouseLeave={() => setHoverId(null)}
                  onClick={() => setActiveId(p.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <circle cx={pt.x} cy={pt.y} r={r * 2.0} fill="url(#glowGold)" opacity={hot ? 0.55 : 0.22} />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={r}
                    fill={isCenter ? 'rgba(211,176,103,0.62)' : 'rgba(242,234,210,0.10)'}
                    stroke={isCenter ? 'rgba(242,234,210,0.55)' : 'rgba(242,234,210,0.25)'}
                    strokeWidth={isCenter ? 1.6 : 1.2}
                  />
                  <text
                    x={pt.x}
                    y={pt.y + r + 18}
                    textAnchor="middle"
                    fill={hot ? 'rgba(242,234,210,0.95)' : 'rgba(241,239,231,0.78)'}
                    fontSize={isCenter ? 14 : 12}
                    fontFamily="Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
                  >
                    {p.name}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      {active && (
        <Modal title={active.name} onClose={() => setActiveId(null)}>
          <div className="pill" style={{ width: 'fit-content', marginBottom: 10 }}>
            {active.label}
          </div>
          <div style={{ fontSize: 15 }}>{active.description}</div>
          {active.id !== 'esenin' && (
            <div className="muted" style={{ marginTop: 12 }}>
              Связь с центром: {byId.get('esenin')?.name}
            </div>
          )}
        </Modal>
      )}
    </section>
  )
}


