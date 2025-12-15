import { useEffect, useRef } from 'react'

export function useAmbientSound(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null)
  const stopRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (!enabled) {
      stopRef.current?.()
      stopRef.current = null
      return
    }

    // Must be triggered by user gesture in most browsers. Our toggle click satisfies this.
    const ctx = ctxRef.current ?? new AudioContext()
    ctxRef.current = ctx

    const osc1 = ctx.createOscillator()
    const osc2 = ctx.createOscillator()
    const lfo = ctx.createOscillator()

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 420

    const gain = ctx.createGain()
    gain.gain.value = 0.00001

    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 8

    osc1.type = 'sine'
    osc2.type = 'triangle'
    // Soft fifth-ish interval for a calm bed (no “music”, just ambience).
    osc1.frequency.value = 110
    osc2.frequency.value = 165

    lfo.type = 'sine'
    lfo.frequency.value = 0.12

    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)

    osc1.connect(filter)
    osc2.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    const now = ctx.currentTime
    gain.gain.setValueAtTime(gain.gain.value, now)
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.6)

    osc1.start()
    osc2.start()
    lfo.start()

    stopRef.current = () => {
      const t = ctx.currentTime
      gain.gain.cancelScheduledValues(t)
      gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.00001), t)
      gain.gain.exponentialRampToValueAtTime(0.00001, t + 0.35)
      window.setTimeout(() => {
        try {
          osc1.stop()
          osc2.stop()
          lfo.stop()
        } catch {
          // ignore
        }
        osc1.disconnect()
        osc2.disconnect()
        lfo.disconnect()
        lfoGain.disconnect()
        filter.disconnect()
        gain.disconnect()
      }, 420)
    }

    // Some browsers start AudioContext suspended; resume it.
    ctx.resume().catch(() => {})

    return () => {
      stopRef.current?.()
      stopRef.current = null
    }
  }, [enabled])
}


