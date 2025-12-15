import { useLayoutEffect, useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useOnceVisible } from '../hooks/useOnceVisible'

gsap.registerPlugin(ScrollTrigger)

export function HeroSection(props: { backgroundUrl?: string; onStart: () => void; onVisible: () => void }) {
  const reduceMotion = useReducedMotion()
  const rootRef = useRef<HTMLElement | null>(null)
  const visibleRef = useOnceVisible<HTMLElement>(props.onVisible, { rootId: 'scroller', threshold: 0.4 })

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: `${Math.round(Math.random() * 92 + 4)}%`,
        top: `${Math.round(Math.random() * 70 + 10)}%`,
        size: Math.round(Math.random() * 10 + 6),
        blur: Math.random() * 0.6,
        opacity: Math.random() * 0.35 + 0.25,
      })),
    [],
  )

  useLayoutEffect(() => {
    rootRef.current = visibleRef.current
    const el = rootRef.current
    if (!el) return
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.heroTitle',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out', delay: 0.15 },
      )
      gsap.fromTo('.heroSub', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.35 })
      gsap.fromTo('.heroBtn', { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.55 })

      gsap.utils.toArray<HTMLElement>('.particle').forEach((p) => {
        const dx = gsap.utils.random(-90, 90, 1)
        const dy = gsap.utils.random(-130, -30, 1)
        const rot = gsap.utils.random(-120, 120, 1)
        gsap.to(p, { x: dx, y: dy, rotate: rot, duration: gsap.utils.random(6, 10, 0.1), ease: 'sine.inOut', repeat: -1, yoyo: true })
      })

      gsap.to('.heroMotif', {
        y: -60,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 },
      })
      gsap.to('.particles', {
        y: -30,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 },
      })
    }, el)
    return () => ctx.revert()
  }, [reduceMotion, visibleRef])

  return (
    <section ref={visibleRef} className="snapSection grain" aria-label="Обложка">
      <div className="heroBg">
        {props.backgroundUrl ? <div className="heroBgImage" style={{ backgroundImage: `url(${props.backgroundUrl})` }} /> : null}
      </div>
      <div className="heroMotif" />
      <div className="particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              filter: `blur(${p.blur}px)`,
            }}
          />
        ))}
      </div>

      <div className="wrap" style={{ position: 'relative' }}>
        <div className="pill glow" style={{ marginBottom: 16, width: 'fit-content' }}>
          Серебряный век • интерактивная биография
        </div>

        <h1 className="h-serif heroTitle" style={{ fontSize: 'clamp(42px, 6vw, 76px)', lineHeight: 1.02, margin: 0 }}>
          Сергей Есенин
        </h1>
        <div className="muted heroSub" style={{ fontSize: 'clamp(15px, 2.1vw, 18px)', maxWidth: 760, marginTop: 14 }}>
          Путешествие по главам жизни: нажимайте на вехи, открывайте фрагменты стихотворения, отвечайте на короткие вопросы — и соберите
          «сертификат читателя».
        </div>

        <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <button className="btn heroBtn" onClick={props.onStart}>
            Начать путешествие
          </button>
          <div className="muted" style={{ fontSize: 13 }}>
            Подсказка: листайте — секции «прилипают» как страницы дневника.
          </div>
        </div>
      </div>
    </section>
  )
}


