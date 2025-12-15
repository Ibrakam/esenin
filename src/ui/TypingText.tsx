import { useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function TypingText(props: { text: string; speedMsPerChar?: number }) {
  const reduceMotion = useReducedMotion()
  const speed = props.speedMsPerChar ?? 18

  const full = useMemo(() => props.text, [props.text])
  const [shown, setShown] = useState(reduceMotion ? full : '')

  useEffect(() => {
    if (reduceMotion) {
      setShown(full)
      return
    }
    setShown('')
    let i = 0
    const t = window.setInterval(() => {
      i += 1
      setShown(full.slice(0, i))
      if (i >= full.length) window.clearInterval(t)
    }, speed)
    return () => window.clearInterval(t)
  }, [full, reduceMotion, speed])

  return <span>{shown}</span>
}


