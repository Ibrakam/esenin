import type { Achievement, AchievementId, GameState, Period, PeriodId } from './types'

export function defaultGameState(): GameState {
  return {
    version: 1,
    visitedSections: {},
    completedPeriods: {},
    quizzesCompleted: {},
    collectedFragments: {},
    achievements: {},
    soundOn: false,
  }
}

export function computeProgressPercent(state: GameState, periods: Period[]): number {
  const done = periods.filter((p) => state.completedPeriods[p.id]).length
  const pct = (done / Math.max(1, periods.length)) * 100
  return Math.round(pct)
}

function allPeriodsCompleted(state: GameState, periods: Period[]): boolean {
  return periods.every((p) => state.completedPeriods[p.id])
}

function allQuizzesCompleted(state: GameState, periods: Period[]): boolean {
  return periods.every((p) => state.quizzesCompleted[p.id])
}

export function unlockAchievements(
  state: GameState,
  achievementList: Achievement[],
  periods: Period[],
): { nextState: GameState; newlyUnlocked: AchievementId[] } {
  const next: GameState = { ...state, achievements: { ...state.achievements } }
  const newlyUnlocked: AchievementId[] = []

  const maybeUnlock = (id: AchievementId, ok: boolean) => {
    if (!ok) return
    if (next.achievements[id]) return
    next.achievements[id] = true
    newlyUnlocked.push(id)
  }

  const visitedAnything = Object.keys(state.visitedSections).length > 0
  maybeUnlock('first_lines', visitedAnything || !!state.completedPeriods.birth)
  maybeUnlock('son_ryazani', !!state.completedPeriods.childhood)
  maybeUnlock('imagist', !!state.completedPeriods.petersburg)
  maybeUnlock('fatal_love', !!state.completedPeriods.duncan)
  maybeUnlock('expert', allPeriodsCompleted(state, periods) && allQuizzesCompleted(state, periods))

  // Keep the stored set stable and ordered by config (helps UI).
  const allowed = new Set(achievementList.map((a) => a.id))
  for (const k of Object.keys(next.achievements) as AchievementId[]) {
    if (!allowed.has(k)) delete next.achievements[k]
  }

  return { nextState: next, newlyUnlocked }
}

export function periodLabel(id: PeriodId): string {
  const map: Record<PeriodId, string> = {
    birth: 'Рождение',
    childhood: 'Детство',
    moscow: 'Москва',
    petersburg: 'Петроград',
    revolution: 'Революция',
    duncan: 'Дункан',
    return: 'Возвращение',
    death: 'Ленинград',
  }
  return map[id]
}


