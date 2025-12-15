import { useMemo, useState } from 'react'
import type { Poem, PoemCategory } from '../lib/types'
import { Modal } from './Modal'
import { useOnceVisible } from '../hooks/useOnceVisible'

const categories: PoemCategory[] = ['О природе', 'О любви', 'О Родине', 'О жизни и смерти']

export function PoetryGallerySection(props: {
  poems: Poem[]
  collectedFragments: Record<string, true>
  totalFragments: string[]
  onVisible: () => void
}) {
  const [activeCategory, setActiveCategory] = useState<PoemCategory>('О природе')
  const [openPoemId, setOpenPoemId] = useState<string | null>(null)
  const ref = useOnceVisible<HTMLElement>(props.onVisible, { rootId: 'scroller', threshold: 0.4 })

  const poem = useMemo(() => props.poems.find((p) => p.id === openPoemId) ?? null, [openPoemId, props.poems])
  const filtered = useMemo(() => props.poems.filter((p) => p.category === activeCategory), [activeCategory, props.poems])

  const collected = Object.keys(props.collectedFragments).length
  const total = props.totalFragments.length

  return (
    <section id="poetry" ref={ref} className="snapSection grain" aria-label="Галерея стихов">
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'baseline' }}>
          <h2 className="h-serif" style={{ fontSize: 'clamp(28px, 4vw, 46px)', margin: 0 }}>
            Галерея стихов
          </h2>
          <div className="pill">
            🧩 фрагменты: <b>{collected}</b> / {total}
          </div>
        </div>
        <div className="muted" style={{ marginTop: 10, maxWidth: 860 }}>
          Нажмите на карточку, чтобы раскрыть текст. Здесь — несколько известных строк (произведения Есенина находятся в общественном достоянии).
        </div>

        <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {categories.map((c) => (
            <button key={c} className={`btn ${c === activeCategory ? '' : 'secondary'}`} onClick={() => setActiveCategory(c)}>
              {c}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {filtered.map((p) => (
            <button
              key={p.id}
              className="card"
              onClick={() => setOpenPoemId(p.id)}
              style={{ padding: 14, textAlign: 'left', cursor: 'pointer' }}
            >
              <div className="h-serif" style={{ fontWeight: 800, fontSize: 18 }}>
                {p.title}
              </div>
              <div className="muted" style={{ marginTop: 6, fontSize: 12 }}>
                {p.category}
                {p.year ? ` • ${p.year}` : ''}
              </div>
              <div className="muted" style={{ marginTop: 10, fontSize: 13 }}>
                {p.text.filter(Boolean).slice(0, 3).join(' ')}…
              </div>
              <div style={{ marginTop: 12 }} className="pill">
                открыть →
              </div>
            </button>
          ))}
        </div>
      </div>

      {poem && (
        <Modal title={poem.title} onClose={() => setOpenPoemId(null)}>
          <div className="muted" style={{ marginBottom: 10 }}>
            {poem.category}
            {poem.year ? ` • ${poem.year}` : ''}
          </div>
          <div style={{ display: 'grid', gap: 6, fontSize: 16 }}>
            {poem.text.map((line, idx) => (
              <div key={idx} style={{ opacity: line ? 1 : 0.55 }}>
                {line || '\u00A0'}
              </div>
            ))}
          </div>
        </Modal>
      )}
    </section>
  )
}


