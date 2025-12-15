import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { achievements } from './data/achievements'
import { circlePeople } from './data/circle'
import { images } from './data/images'
import { periods } from './data/periods'
import { poems } from './data/poems'
import { quizzesByPeriod } from './data/quizzes'
import { useAmbientSound } from './hooks/useAmbientSound'
import { useLocalStorageState } from './hooks/useLocalStorageState'
import { useReducedMotion } from './hooks/useReducedMotion'
import { computeProgressPercent, defaultGameState, unlockAchievements } from './lib/game'
import type { AchievementId, GameState, PeriodId } from './lib/types'
import { BadgeToast } from './ui/BadgeToast'
import { CircleSection } from './ui/CircleSection'
import { FooterSection } from './ui/FooterSection'
import { FinalSection } from './ui/FinalSection'
import { HeroSection } from './ui/HeroSection'
import { JourneyPeriodSection } from './ui/JourneyPeriodSection'
import { ModalHost } from './ui/ModalHost'
import { Modal } from './ui/Modal'
import { PoetryGallerySection } from './ui/PoetryGallerySection'
import { Preloader } from './ui/Preloader'
import { QuizModal } from './ui/QuizModal'
import { TimelineSection } from './ui/TimelineSection'
import { TopHUD } from './ui/TopHUD'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const reduceMotion = useReducedMotion()
  const scrollerRef = useRef<HTMLDivElement | null>(null)

  const [state, setState] = useLocalStorageState<GameState>('esenin.game.v1', defaultGameState)
  const [preloading, setPreloading] = useState(true)
  const [activeQuizPeriod, setActiveQuizPeriod] = useState<PeriodId | null>(null)
  const [gatePeriod, setGatePeriod] = useState<PeriodId | null>(null)
  const [toastAchievement, setToastAchievement] = useState<AchievementId | null>(null)

  const progressPercent = useMemo(() => computeProgressPercent(state, periods), [state])

  useAmbientSound(state.soundOn)

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    ScrollTrigger.defaults({ scroller })
    ScrollTrigger.refresh()
    return () => {
      ScrollTrigger.defaults({})
    }
  }, [])

  useEffect(() => {
    const t = window.setTimeout(() => setPreloading(false), reduceMotion ? 250 : 1100)
    return () => window.clearTimeout(t)
  }, [reduceMotion])

  useEffect(() => {
    const { nextState, newlyUnlocked } = unlockAchievements(state, achievements, periods)
    if (newlyUnlocked.length > 0) {
      setState(nextState)
      setToastAchievement(newlyUnlocked[0]!)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.visitedSections, state.completedPeriods, state.collectedFragments, state.quizzesCompleted])

  const openQuiz = (periodId: PeriodId) => {
    if (!quizzesByPeriod[periodId]) return
    setActiveQuizPeriod(periodId)
  }

  const onVisitSection = (sectionId: string) => {
    if (state.visitedSections[sectionId]) return
    setState((s) => ({ ...s, visitedSections: { ...s.visitedSections, [sectionId]: true } }))
  }

  const onGate = (periodId: PeriodId) => {
    // If quiz isn't completed, do not allow advancing. Snap back to this section and show the gate modal.
    if (state.quizzesCompleted[periodId]) return
    const el = document.getElementById(`period:${periodId}`)
    el?.scrollIntoView({ behavior: 'auto', block: 'start' })
    setGatePeriod(periodId)
  }

  const onCollectFragment = (fragmentId: string) => {
    if (state.collectedFragments[fragmentId]) return
    setState((s) => ({
      ...s,
      collectedFragments: { ...s.collectedFragments, [fragmentId]: true },
    }))
  }

  const onQuizComplete = (periodId: PeriodId) => {
    setState((s) => ({
      ...s,
      quizzesCompleted: { ...s.quizzesCompleted, [periodId]: true },
      completedPeriods: { ...s.completedPeriods, [periodId]: true },
    }))
    setActiveQuizPeriod(null)
    setGatePeriod(null)

    // Auto-advance to the next chapter (or to poetry after the last).
    const idx = periods.findIndex((p) => p.id === periodId)
    const nextId = periods[idx + 1]?.id
    window.setTimeout(() => {
      if (nextId) document.getElementById(`period:${nextId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else document.getElementById('poetry')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  const onResetProgress = () => {
    if (!window.confirm('Сбросить прогресс путешествия?')) return
    setState(defaultGameState())
  }

  const canClaimFinal = progressPercent >= 100
  const firstLockedIndex = useMemo(() => {
    const i = periods.findIndex((p) => !state.quizzesCompleted[p.id])
    return i === -1 ? periods.length - 1 : i
  }, [state.quizzesCompleted])

  return (
    <>
      <Preloader visible={preloading} />

      <TopHUD
        progressPercent={progressPercent}
        achievements={achievements}
        unlocked={state.achievements}
        fragments={state.collectedFragments}
        onReset={onResetProgress}
        soundOn={state.soundOn}
        onToggleSound={(next) => setState((s) => ({ ...s, soundOn: next }))}
      />

      <div id="scroller" ref={scrollerRef} className="scroller">
        <HeroSection
          backgroundUrl={images.hero}
          onStart={() => document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          onVisible={() => onVisitSection('hero')}
        />

        <TimelineSection
          id="timeline"
          periods={periods}
          completed={state.completedPeriods}
          maxUnlockedIndex={firstLockedIndex}
          onGoTo={(pid) => document.getElementById(`period:${pid}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          onVisible={() => onVisitSection('timeline')}
        />

        {periods.map((p) => (
          <JourneyPeriodSection
            key={p.id}
            period={p}
            photoUrl={images.periods[p.id]}
            completed={!!state.completedPeriods[p.id]}
            quizCompleted={!!state.quizzesCompleted[p.id]}
            fragmentCollected={!!state.collectedFragments[p.fragmentId]}
            onGate={() => onGate(p.id)}
            onStartQuiz={() => openQuiz(p.id)}
            onCollectFragment={() => onCollectFragment(p.fragmentId)}
            onVisible={() => onVisitSection(`period:${p.id}`)}
          />
        ))}

        <PoetryGallerySection
          poems={poems}
          collectedFragments={state.collectedFragments}
          totalFragments={periods.map((p) => p.fragmentId)}
          onVisible={() => onVisitSection('poetry')}
        />

        <CircleSection people={circlePeople} onVisible={() => onVisitSection('circle')} />

        <FinalSection
          canClaim={canClaimFinal}
          achievements={achievements}
          unlocked={state.achievements}
          fragments={state.collectedFragments}
          onVisible={() => onVisitSection('final')}
        />

        <FooterSection onVisible={() => onVisitSection('footer')} />
      </div>

      <ModalHost />

      {activeQuizPeriod && (
        <QuizModal
          periodId={activeQuizPeriod}
          quiz={quizzesByPeriod[activeQuizPeriod]}
          onClose={() => setActiveQuizPeriod(null)}
          onComplete={() => onQuizComplete(activeQuizPeriod)}
        />
      )}

      {gatePeriod && (
        <Modal
          title="Чтобы продолжить путешествие"
          onClose={() => {
            // Allow closing to keep reading the same chapter, but the gate will trigger again on attempt to advance.
            setGatePeriod(null)
          }}
        >
          <div className="muted" style={{ marginBottom: 12 }}>
            Эта глава “откроется” дальше только после викторины. Это короткие 2 вопроса — без оценок и давления.
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              className="btn"
              onClick={() => {
                setGatePeriod(null)
                openQuiz(gatePeriod)
              }}
            >
              Пройти викторину
            </button>
            <button className="btn secondary" onClick={() => setGatePeriod(null)}>
              Остаться в главе
            </button>
          </div>
        </Modal>
      )}

      {toastAchievement && (
        <BadgeToast
          achievement={achievements.find((a) => a.id === toastAchievement)!}
          onDone={() => setToastAchievement(null)}
        />
      )}
    </>
  )
}
