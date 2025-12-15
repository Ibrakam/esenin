import type { RefObject } from 'react'
import { useEffect, useRef } from 'react'

export function useOnceVisible<T extends HTMLElement>(
  onVisible: () => void,
  options?: { threshold?: number; rootId?: string },
): RefObject<T> {
  const ref = useRef<T>(null!)
  const fired = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const root = (options?.rootId ? document.getElementById(options.rootId) : null) ?? null
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        if (fired.current) return
        if (!entry.isIntersecting) return
        fired.current = true
        onVisible()
        obs.disconnect()
      },
      { root, threshold: options?.threshold ?? 0.55 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [onVisible, options?.rootId, options?.threshold])

  return ref
}


