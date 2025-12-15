import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useOnceVisible } from '../hooks/useOnceVisible'
import type { Period } from '../lib/types'
import { TypingText } from './TypingText'
import { fragmentHotspots } from '../data/fragmentHotspots'

gsap.registerPlugin(ScrollTrigger)

export function JourneyPeriodSection(props: {
  period: Period
  photoUrl?: string
  completed: boolean
  quizCompleted: boolean
  fragmentCollected: boolean
  onGate: () => void
  onStartQuiz: () => void
  onCollectFragment: () => void
  onVisible: () => void
}) {
  const reduceMotion = useReducedMotion()
  const ref = useOnceVisible<HTMLElement>(props.onVisible, { rootId: 'scroller', threshold: 0.5 })

  const rootRef = useRef<HTMLElement | null>(null)
  // If quiz isn't completed, we may need to gate multiple times (scroll-snap can push the user forward).
  // So we *don't* use a one-shot ref here.

  useLayoutEffect(() => {
    rootRef.current = ref.current
    const el = rootRef.current
    if (!el) return
    // Gate trigger: if quiz isn't completed, block advancing when user reaches the end of the chapter.
    const completionTrigger = ScrollTrigger.create({
      trigger: el,
      start: 'bottom 65%',
      onEnter: () => {
        if (props.quizCompleted) return
        props.onGate()
      },
    })

    if (reduceMotion) {
      return () => completionTrigger.kill()
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.jpReveal',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: 'top 72%' },
        },
      )
      gsap.fromTo(
        '.jpPhoto',
        { scale: 1.06, opacity: 0.85 },
        { scale: 1.0, opacity: 1, duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 80%' } },
      )

      // Real “Ken Burns”: slow pan+zoom while the section is on screen.
      // Direction varies a bit per period so every chapter feels unique.
      const dir = props.period.id === 'moscow' || props.period.id === 'petersburg' ? 1 : -1
      const ken = gsap.to('.periodPhotoImage', {
        scale: 1.16,
        x: 14 * dir,
        y: -10 * dir,
        rotate: 0.15 * dir,
        duration: 10,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        paused: true,
        transformOrigin: '50% 50%',
      })

      ScrollTrigger.create({
        trigger: el,
        start: 'top 70%',
        end: 'bottom 30%',
        onEnter: () => ken.play(),
        onEnterBack: () => ken.play(),
        onLeave: () => ken.pause(0),
        onLeaveBack: () => ken.pause(0),
      })
    }, el)
    return () => {
      completionTrigger.kill()
      ctx.revert()
    }
  }, [props, reduceMotion, ref])

  useEffect(() => {
    // Tiny micro-interaction pulse for the fragment button when not collected.
    const el = rootRef.current?.querySelector('.fragmentSpot') as HTMLElement | null
    if (!el) return
    if (reduceMotion) return
    if (props.fragmentCollected) return
    const t = gsap.to(el, { scale: 1.06, duration: 1.1, ease: 'sine.inOut', repeat: -1, yoyo: true })
    return () => {
      t.kill()
    }
  }, [props.fragmentCollected, reduceMotion])

  return (
    <section id={`period:${props.period.id}`} ref={ref} className="snapSection grain" aria-label={`Период: ${props.period.title}`}>
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div className="pill glow jpReveal">
            {props.completed ? '✅ глава пройдена' : '⏳ глава в пути'} • {props.period.years}
          </div>
          <div className="pill jpReveal" style={{ borderColor: 'rgba(211,176,103,0.24)' }}>
            🧭 {props.period.title}
          </div>
        </div>

        <h2 className="h-serif jpReveal" style={{ fontSize: 'clamp(30px, 4.2vw, 50px)', margin: '12px 0 0' }}>
          {props.period.title}
        </h2>
        <div className="muted jpReveal" style={{ marginTop: 10, maxWidth: 880 }}>
          {props.period.subtitle}
        </div>

        <div className="periodGrid" style={{ marginTop: 18 }}>
          <div className="card jpReveal" style={{ padding: 16 }}>
            <div style={{ display: 'grid', gap: 10 }}>
              {props.period.body.map((p, idx) => (
                <div key={idx} className="jpBodyText">
                  {p}
                </div>
              ))}
            </div>

            <div style={{ marginTop: 14, display: 'grid', gap: 8 }}>
              <div className="h-serif" style={{ fontWeight: 800 }}>
                Ключевые факты
              </div>
              <ul className="muted" style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6 }}>
                {props.period.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: 14 }} className="card" aria-label="Превью стихов" >
              <div style={{ padding: 14, borderRadius: 16, background: 'rgba(242,234,210,0.06)', border: '1px solid rgba(242,234,210,0.10)' }}>
                <div className="h-serif" style={{ fontWeight: 800 }}>
                  {props.period.poemPreview.title}
                </div>
                <div className="muted" style={{ marginTop: 8, fontStyle: 'italic' }}>
                  {props.period.poemPreview.lines.join(' / ')}
                </div>
                {props.period.quote && (
                  <div style={{ marginTop: 10 }} className="pill">
                    <TypingText text={props.period.quote} />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="card jpReveal" style={{ padding: 16, position: 'relative' }}>
            <div className="photo jpPhoto" aria-label="Историческая фотография (фон)">
              {props.photoUrl ? (
                <div
                  className="periodPhotoImage"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `url(${props.photoUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: 0.72,
                    filter: 'saturate(0.95) contrast(1.06)',
                  }}
                />
              ) : null}

              {!props.fragmentCollected && (
                <button
                  type="button"
                  className="fragmentSpot"
                  aria-label="Найденный объект: фрагмент стихотворения"
                  onClick={props.onCollectFragment}
                  style={{
                    left: `${fragmentHotspots[props.period.id].xPct}%`,
                    top: `${fragmentHotspots[props.period.id].yPct}%`,
                  }}
                >
                  <span className="fragmentSpotInner">🧩</span>
                </button>
              )}

              <div
                style={{
                  position: 'absolute',
                  inset: 16,
                  borderRadius: 14,
                  border: '1px dashed rgba(242,234,210,0.20)',
                  pointerEvents: 'none',
                  zIndex: 4,
                }}
              />
              <div className="muted" style={{ position: 'absolute', left: 16, top: 16, fontSize: 12, pointerEvents: 'none', zIndex: 4 }}>
                историческое фото • эффект Ken Burns
              </div>
              <div className="muted" style={{ position: 'absolute', left: 16, bottom: 16, maxWidth: 420, fontSize: 13, pointerEvents: 'none', zIndex: 4 }}>
                
              </div>
            </div>

            <div className="periodActions">
              <div className="muted fragmentHint" style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <span>
                  {props.fragmentCollected
                    ? 'Фрагмент уже найден — отлично.'
                    : 'Найдите 🧩 на фото и нажмите (тапните) — это часть стихотворения.'}
                </span>
                {props.fragmentCollected && <span className="pill glow">🧩 найден</span>}
              </div>

              <div className="quizActionsRow">
                <button className="btn" onClick={props.onStartQuiz} disabled={props.quizCompleted}>
                  {props.quizCompleted ? '✅ Викторина пройдена' : 'Пройти викторину'}
                </button>
                {!props.quizCompleted && <span className="muted quizLockHint">Чтобы перейти дальше, нужно пройти викторину.</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


