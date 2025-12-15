import { useMemo, useState } from 'react'
import type { Quiz } from '../lib/types'
import { Modal } from './Modal'

export function QuizModal(props: { periodId: string; quiz: Quiz; onClose: () => void; onComplete: () => void }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})

  const q = props.quiz.questions[step]
  const isLast = step === props.quiz.questions.length - 1

  const score = useMemo(() => {
    return props.quiz.questions.reduce((acc, qq) => {
      const a = answers[qq.id]
      return acc + (a === qq.correctIndex ? 1 : 0)
    }, 0)
  }, [answers, props.quiz.questions])

  return (
    <Modal
      title={props.quiz.title}
      onClose={props.onClose}
    >
      <div className="muted" style={{ marginBottom: 10 }}>
        Вопрос {step + 1} из {props.quiz.questions.length}
      </div>

      <div className="card" style={{ padding: 14, background: 'rgba(242,234,210,0.05)' }}>
        <div className="h-serif" style={{ fontWeight: 850, fontSize: 18 }}>
          {q.prompt}
        </div>
        <div style={{ marginTop: 10, display: 'grid', gap: 8 }}>
          {q.options.map((opt, idx) => {
            const selected = answers[q.id] === idx
            return (
              <button
                key={idx}
                className="btn secondary"
                onClick={() => setAnswers((a) => ({ ...a, [q.id]: idx }))}
                style={{
                  textAlign: 'left',
                  borderColor: selected ? 'rgba(211,176,103,0.65)' : undefined,
                  background: selected ? 'rgba(211,176,103,0.12)' : undefined,
                }}
              >
                {selected ? '● ' : '○ '}
                {opt}
              </button>
            )
          })}
        </div>

        {typeof answers[q.id] === 'number' && (
          <div className="muted" style={{ marginTop: 10, fontSize: 13 }}>
            {answers[q.id] === q.correctIndex ? 'Верно.' : 'Почти.'}
            {q.explanation ? ` ${q.explanation}` : ''}
          </div>
        )}
      </div>

      <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="pill">
          Текущий счёт: <b>{score}</b> / {props.quiz.questions.length}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn secondary" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
            ← Назад
          </button>
          {!isLast ? (
            <button className="btn" disabled={typeof answers[q.id] !== 'number'} onClick={() => setStep((s) => s + 1)}>
              Дальше →
            </button>
          ) : (
            <button className="btn" disabled={props.quiz.questions.some((qq) => typeof answers[qq.id] !== 'number')} onClick={props.onComplete}>
              Завершить
            </button>
          )}
        </div>
      </div>
    </Modal>
  )
}


