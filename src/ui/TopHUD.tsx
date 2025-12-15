import { useMemo, useState } from 'react'
import { fragments as fragmentsMap } from '../data/fragments'
import type { Achievement } from '../lib/types'
import { Modal } from './Modal'

export function TopHUD(props: {
  progressPercent: number
  achievements: Achievement[]
  unlocked: Partial<Record<string, true>>
  fragments: Record<string, true>
  onReset: () => void
  soundOn: boolean
  onToggleSound: (next: boolean) => void
}) {
  const [showAchievements, setShowAchievements] = useState(false)
  const [showFragments, setShowFragments] = useState(false)

  const unlockedCount = useMemo(() => Object.keys(props.unlocked ?? {}).length, [props.unlocked])
  const fragmentCount = useMemo(() => Object.keys(props.fragments ?? {}).length, [props.fragments])
  const totalFragments = Object.keys(fragmentsMap).length

  return (
    <>
      <div className="hud">
        <div className="hudRow">
          <div className="pill glow" style={{ gap: 10 }}>
            <span className="muted" style={{ fontSize: 12 }}>
              Прочитано <b>{props.progressPercent}%</b>
            </span>
            <div className="progressBar" aria-label="Прогресс биографии">
              <div style={{ width: `${props.progressPercent}%` }} />
            </div>
          </div>
        </div>

        <div className="hudRow">
          <button className="btn secondary" onClick={() => setShowFragments(true)}>
            🧩 Фрагменты {fragmentCount}/{totalFragments}
          </button>
          <button className="btn secondary" onClick={() => setShowAchievements(true)}>
            🏅 Достижения {unlockedCount}/{props.achievements.length}
          </button>
          <button className="btn secondary" onClick={() => props.onToggleSound(!props.soundOn)} aria-pressed={props.soundOn}>
            {props.soundOn ? '🔊 Звук' : '🔇 Звук'}
          </button>
          <button className="btn secondary" onClick={props.onReset}>
            Сброс
          </button>
        </div>
      </div>

      {showAchievements && (
        <Modal title="Достижения" onClose={() => setShowAchievements(false)}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {props.achievements.map((a) => {
              const ok = !!props.unlocked?.[a.id]
              return (
                <div key={a.id} className="card" style={{ padding: 14, opacity: ok ? 1 : 0.62 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <div className="h-serif" style={{ fontWeight: 700 }}>
                      {a.icon} {a.title}
                    </div>
                    <div className="pill" style={{ padding: '4px 8px', fontSize: 12 }}>
                      {ok ? 'Открыто' : 'Закрыто'}
                    </div>
                  </div>
                  <div className="muted" style={{ marginTop: 8, fontSize: 13 }}>
                    {a.description}
                  </div>
                </div>
              )
            })}
          </div>
        </Modal>
      )}

      {showFragments && (
        <Modal
          title="Собранные фрагменты"
          onClose={() => setShowFragments(false)}
          right={
            <button
              className="btn"
              onClick={() => {
                window.print()
              }}
            >
              Печать / PDF
            </button>
          }
        >
          <div className="muted" style={{ marginBottom: 10 }}>
            Фрагменты складываются в стихотворение. Соберите все, чтобы увидеть цельное звучание.
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            {Object.entries(fragmentsMap).map(([id, frag]) => {
              const ok = !!props.fragments[id]
              return (
                <div key={id} className="card" style={{ padding: 14, opacity: ok ? 1 : 0.55 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <div className="h-serif" style={{ fontWeight: 650 }}>
                      {ok ? '🧩' : '□'} {frag.label}
                    </div>
                    <div className="pill" style={{ padding: '4px 8px', fontSize: 12 }}>
                      {ok ? 'собрано' : 'не найдено'}
                    </div>
                  </div>
                  <div style={{ marginTop: 8, fontSize: 14 }}>{ok ? frag.text : '…'}</div>
                </div>
              )
            })}
          </div>
        </Modal>
      )}
    </>
  )
}


