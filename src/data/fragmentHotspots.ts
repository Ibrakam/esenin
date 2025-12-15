import type { PeriodId } from '../lib/types'

export type Hotspot = { xPct: number; yPct: number }

// Where the collectible fragment appears on the photo (percent-based for responsiveness).
export const fragmentHotspots: Record<PeriodId, Hotspot> = {
  birth: { xPct: 78, yPct: 72 },
  childhood: { xPct: 22, yPct: 66 },
  moscow: { xPct: 68, yPct: 28 },
  petersburg: { xPct: 34, yPct: 34 },
  revolution: { xPct: 58, yPct: 62 },
  duncan: { xPct: 24, yPct: 30 },
  return: { xPct: 76, yPct: 40 },
  death: { xPct: 40, yPct: 74 },
}


