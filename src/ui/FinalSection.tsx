import { useMemo } from 'react'
import type { Achievement } from '../lib/types'
import { useOnceVisible } from '../hooks/useOnceVisible'

export function FinalSection(props: {
  canClaim: boolean
  achievements: Achievement[]
  unlocked: Partial<Record<string, true>>
  fragments: Record<string, true>
  onVisible: () => void
}) {
  const ref = useOnceVisible<HTMLElement>(props.onVisible, { rootId: 'scroller', threshold: 0.35 })

  const unlockedCount = useMemo(() => Object.keys(props.unlocked ?? {}).length, [props.unlocked])
  const fragmentsCount = useMemo(() => Object.keys(props.fragments ?? {}).length, [props.fragments])

  return (
    <section id="final" ref={ref} className="snapSection grain" aria-label="Финал">
      <div className="wrap">
        <h2 className="h-serif" style={{ fontSize: 'clamp(28px, 4vw, 46px)', margin: 0 }}>
          Наследие
        </h2>
        <div className="muted" style={{ marginTop: 10, maxWidth: 920 }}>
          Есенин остаётся «слышным» — в школьном чтении, в музыке, в разговоре о России и о человеке. Эта страница — не про «финал ради финала»,
          а про продолжение: когда текст становится частью языка.
        </div>

        <div className="periodGrid" style={{ marginTop: 16 }}>
          <div className="card" style={{ padding: 16 }}>
            <div className="h-serif" style={{ fontWeight: 850, fontSize: 20 }}>
              Мемориальные места (ориентир)
            </div>
            <div className="muted" style={{ marginTop: 10 }}>
              Мини-карта — как список точек. При желании позже можно подключить настоящую карту (например, через API).
            </div>
            <div style={{ marginTop: 12, display: 'grid', gap: 10 }}>
              {[
                { name: 'Константиново — музей-заповедник', hint: 'Рязанская область' },
                { name: 'Москва — литературные адреса и архивы', hint: 'разные точки' },
                { name: 'Санкт-Петербург (Петроград/Ленинград) — места эпохи', hint: 'центр города' },
                { name: 'Памятники и мемориальные доски', hint: 'по регионам' },
              ].map((p) => (
                <div key={p.name} className="card" style={{ padding: 12, background: 'rgba(242,234,210,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                    <div className="h-serif" style={{ fontWeight: 750 }}>
                      📍 {p.name}
                    </div>
                    <div className="muted" style={{ fontSize: 12 }}>
                      {p.hint}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 16 }}>
            <div className="h-serif" style={{ fontWeight: 850, fontSize: 20 }}>
              Итог путешествия
            </div>
            <div className="muted" style={{ marginTop: 10 }}>
              Достижения: <b>{unlockedCount}</b> / {props.achievements.length} • Фрагменты: <b>{fragmentsCount}</b>
            </div>

            <div className="card" style={{ padding: 16, marginTop: 14, background: 'rgba(242,234,210,0.05)' }}>
              <div className="h-serif" style={{ fontSize: 22, fontWeight: 900 }}>
                Сертификат читателя
              </div>
              <div className="muted" style={{ marginTop: 8 }}>
                «Я прошёл(ла) интерактивное путешествие по жизни Сергея Есенина».
              </div>
              <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  className="btn"
                  disabled={!props.canClaim}
                  onClick={() => {
                    window.print()
                  }}
                  title={!props.canClaim ? 'Завершите все главы, чтобы получить сертификат' : 'Откроется диалог печати (можно сохранить как PDF)'}
                >
                  {props.canClaim ? '🏆 Получить (печать / PDF)' : '🏆 Завершите все главы'}
                </button>
                <button
                  className="btn secondary"
                  onClick={async () => {
                    const text = 'Я прошёл(ла) интерактивное путешествие по жизни Сергея Есенина.'
                    try {
                      await navigator.clipboard.writeText(text)
                      alert('Текст для шаринга скопирован в буфер обмена.')
                    } catch {
                      alert(text)
                    }
                  }}
                >
                  Поделиться
                </button>
              </div>
            </div>

            <div className="muted" style={{ marginTop: 12, fontSize: 13 }}>
              Примечание: этот проект — образовательная «игра-биография», без сенсационности и без подмены содержания эффектами.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


