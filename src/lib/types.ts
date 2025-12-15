export type PeriodId =
  | 'birth'
  | 'childhood'
  | 'moscow'
  | 'petersburg'
  | 'revolution'
  | 'duncan'
  | 'return'
  | 'death'

export type AchievementId = 'first_lines' | 'son_ryazani' | 'imagist' | 'fatal_love' | 'expert'

export type Achievement = {
  id: AchievementId
  title: string
  description: string
  icon: string
}

export type Period = {
  id: PeriodId
  years: string
  title: string
  subtitle: string
  body: string[]
  facts: string[]
  poemPreview: { title: string; lines: string[] }
  quote?: string
  fragmentId: string
}

export type PoemCategory = 'О природе' | 'О любви' | 'О Родине' | 'О жизни и смерти'

export type Poem = {
  id: string
  title: string
  category: PoemCategory
  year?: string
  text: string[]
}

export type QuizQuestion = {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation?: string
}

export type Quiz = {
  title: string
  questions: QuizQuestion[]
}

export type GameState = {
  version: 1
  visitedSections: Record<string, true>
  completedPeriods: Partial<Record<PeriodId, true>>
  quizzesCompleted: Partial<Record<PeriodId, true>>
  collectedFragments: Record<string, true>
  achievements: Partial<Record<AchievementId, true>>
  soundOn: boolean
}


