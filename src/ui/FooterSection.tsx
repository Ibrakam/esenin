import { useOnceVisible } from '../hooks/useOnceVisible'

export function FooterSection(props: { onVisible: () => void }) {
  const ref = useOnceVisible<HTMLElement>(props.onVisible, { rootId: 'scroller', threshold: 0.3 })

  return (
    <footer id="footer" ref={ref} className="snapSection grain" aria-label="Подвал">
      <div className="wrap">
        <div className="card" style={{ padding: 16 }}>
          <div className="h-serif" style={{ fontWeight: 900, fontSize: 20 }}>
            Источники и справочные материалы
          </div>
          <ul className="muted" style={{ marginTop: 10, paddingLeft: 18, display: 'grid', gap: 8 }}>
            <li>Общие биографические справки (энциклопедические статьи, музейные материалы).</li>
            <li>Публикации и собрания сочинений (общественное достояние).</li>
            <li>Фотографии/архивы — добавляются отдельно при необходимости (в этом макете используются стилизованные «плашки»).</li>
          </ul>

          <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => window.print()}>
              Скачать PDF (через печать)
            </button>
            <a className="btn secondary" href="https://ru.wikipedia.org/wiki/%D0%95%D1%81%D0%B5%D0%BD%D0%B8%D0%BD,_%D0%A1%D0%B5%D1%80%D0%B3%D0%B5%D0%B9_%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80%D0%BE%D0%B2%D0%B8%D1%87" target="_blank" rel="noreferrer">
              Биография (справочно)
            </a>
          </div>

          <div className="muted" style={{ marginTop: 14, fontSize: 12 }}>
            Проект: интерактивная биография • Технологии: React + GSAP • Сделано с уважением к тексту.
          </div>
        </div>
      </div>
    </footer>
  )
}


